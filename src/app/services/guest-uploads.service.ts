import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Photo } from '../shared/models';

@Injectable({
  providedIn: 'root',
})
export class GuestUploadsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/guest-uploads`;
  private readonly adminHeaders = {
    headers: {
      'x-admin-token': environment.adminApiToken,
    },
  };

  getAll() {
    return this.http.get<Photo[]>(this.baseUrl, this.adminHeaders);
  }

  delete(id: string) {
    return this.http.delete<{ success: boolean }>(`${this.baseUrl}/${id}`, this.adminHeaders);
  }
}
