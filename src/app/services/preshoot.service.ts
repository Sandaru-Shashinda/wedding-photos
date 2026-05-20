import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { PreshootItem } from '../shared/models';

@Injectable({
  providedIn: 'root',
})
export class PreshootService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/preshoot`;
  private readonly adminHeaders = {
    headers: {
      'x-admin-token': environment.adminApiToken,
    },
  };

  getAll() {
    return this.http.get<PreshootItem[]>(this.baseUrl);
  }

  upload(files: File[]) {
    const payload = new FormData();
    files.forEach((file) => payload.append('files', file));
    return this.http.post<PreshootItem[]>(`${this.baseUrl}/upload`, payload, this.adminHeaders);
  }

  delete(id: string) {
    return this.http.delete<{ success: boolean }>(`${this.baseUrl}/${id}`, this.adminHeaders);
  }
}
