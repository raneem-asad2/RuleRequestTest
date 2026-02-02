import { SignatureItem } from "./signature-item";

export interface SignatureGroup {
  signatureNumber: string;
  items: SignatureItem[];
}
