import { GenericData } from "@knocklabs/types";

export interface SetChannelDataInput {
  channelId: string;
  channelData: GenericData;
}

export interface GetChannelDataInput {
  channelId: string;
}

/** Error thrown when a request made by the user client fails. */
export type UserRequestError = Error & {
  /** The HTTP status code of the response, e.g. `404`. */
  status?: number;
};
