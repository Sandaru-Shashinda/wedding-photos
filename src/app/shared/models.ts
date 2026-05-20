export interface Wish {
  _id?: string;
  name: string;
  message: string;
  createdAt: string;
}

export interface Photo {
  _id?: string;
  url: string;
  publicId?: string;
  fileType?: string;
  uploadedBy: string;
  createdAt: string;
  isReported: boolean;
  isHidden: boolean;
}

export interface PreshootItem {
  _id?: string;
  fileUrl: string;
  publicId: string;
  fileType: string;
  createdAt: string;
}
