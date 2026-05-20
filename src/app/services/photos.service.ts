import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Photo } from '../shared/models';

@Injectable({
  providedIn: 'root',
})
export class PhotosService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/photos`;
  private readonly adminHeaders = {
    headers: {
      'x-admin-token': environment.adminApiToken,
    },
  };

  uploadPhoto(file: File, uploadedBy: string) {
    const payload = new FormData();
    payload.append('image', file);
    payload.append('uploadedBy', uploadedBy);

    return this.http.post<Photo>(`${this.baseUrl}/upload`, payload);
  }

  getVisiblePhotos() {
    return this.http.get<Photo[]>(this.baseUrl);
  }

  getAllPhotos() {
    return this.http.get<Photo[]>(`${this.baseUrl}/all`, this.adminHeaders);
  }

  reportPhoto(id: string) {
    return this.http.patch<Photo>(`${this.baseUrl}/${id}/report`, {});
  }

  hidePhoto(id: string) {
    return this.http.patch<Photo>(`${this.baseUrl}/${id}/hide`, {}, this.adminHeaders);
  }

  unhidePhoto(id: string) {
    return this.http.patch<Photo>(`${this.baseUrl}/${id}/unhide`, {}, this.adminHeaders);
  }

  deletePhoto(id: string) {
    return this.http.delete<{ success: boolean }>(`${this.baseUrl}/${id}`, this.adminHeaders);
  }
}
