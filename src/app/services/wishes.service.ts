import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Wish } from '../shared/models';

export interface CreateWishRequest {
  name: string;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class WishesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/wishes`;
  private readonly adminHeaders = {
    headers: {
      'x-admin-token': environment.adminApiToken,
    },
  };

  createWish(payload: CreateWishRequest) {
    return this.http.post<Wish>(this.baseUrl, payload);
  }

  getWishes() {
    return this.http.get<Wish[]>(this.baseUrl);
  }

  deleteWish(id: string) {
    return this.http.delete<{ success: boolean }>(`${this.baseUrl}/${id}`, this.adminHeaders);
  }
}
