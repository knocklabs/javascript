import { ChannelData, UserRequestError } from "@knocklabs/client";
import { useKnockClient } from "@knocklabs/react-core";
import React, { createContext, useCallback, useContext } from "react";

export interface Device {
  token: string;
  locale?: string;
  timezone?: string;
}

export interface KnockPushNotificationContextType {
  registerPushTokenToChannel(
    token: string,
    channelId: string,
  ): Promise<ChannelData | void>;
  unregisterPushTokenFromChannel(
    token: string,
    channelId: string,
  ): Promise<ChannelData | void>;
}

const KnockPushNotificationContext = createContext<
  KnockPushNotificationContextType | undefined
>(undefined);

export interface KnockPushNotificationProviderProps {
  children?: React.ReactElement;
}

export const KnockPushNotificationProvider: React.FC<
  KnockPushNotificationProviderProps
> = ({ children }) => {
  const knockClient = useKnockClient();

  const setChannelData = useCallback(
    async (devices: Device[], channelId: string): Promise<ChannelData> => {
      return knockClient.user.setChannelData({
        channelId: channelId,
        channelData: { devices: devices },
      });
    },
    [knockClient],
  );

  const getDevices = useCallback(
    async (channelId: string): Promise<Device[]> => {
      try {
        const result: ChannelData = await knockClient.user.getChannelData({
          channelId: channelId,
        });
        return result.data["devices"] || [];
      } catch (error) {
        // Only a 404 means there are no devices yet. Saving after any other
        // error would remove the user's other devices.
        if ((error as UserRequestError).status === 404) {
          return [];
        }
        throw error;
      }
    },
    [knockClient],
  );

  // Acts like an upsert. Inserts or updates
  const registerPushTokenToChannel = useCallback(
    async (token: string, channelId: string): Promise<ChannelData | void> => {
      const newDevice: Device = {
        token,
        locale: Intl.DateTimeFormat().resolvedOptions().locale,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      };

      const devices = await getDevices(channelId);

      const existingDeviceIndex = devices.findIndex(
        (device) => device.token === token,
      );

      // add device to devices array
      if (existingDeviceIndex === -1) {
        devices.push(newDevice);
      }
      // update device case
      else {
        devices[existingDeviceIndex] = newDevice;
      }

      const result = await setChannelData(devices, channelId);
      knockClient.log("[Knock] registerPushTokenToChannel success");
      return result;
    },
    [knockClient, getDevices, setChannelData],
  );

  const unregisterPushTokenFromChannel = useCallback(
    async (token: string, channelId: string): Promise<ChannelData | void> => {
      return knockClient.user
        .getChannelData({ channelId: channelId })
        .then((result: ChannelData) => {
          const devices: Device[] = result.data["devices"] || [];

          const updatedDevices = devices.filter(
            (device) => device.token !== token,
          );
          knockClient.log("unregisterPushTokenFromChannel success");
          return setChannelData(updatedDevices, channelId);
        })
        .catch((error) => {
          console.error(
            `[Knock] Error deregistering device from channel:`,
            error,
          );
        });
    },
    [knockClient, setChannelData],
  );

  return (
    <KnockPushNotificationContext.Provider
      value={{ registerPushTokenToChannel, unregisterPushTokenFromChannel }}
    >
      {children}
    </KnockPushNotificationContext.Provider>
  );
};

export const usePushNotifications = (): KnockPushNotificationContextType => {
  const context = useContext(KnockPushNotificationContext);
  if (context === undefined) {
    throw new Error(
      "[Knock] usePushNotifications must be used within a KnockPushNotificationProvider",
    );
  }
  return context;
};
