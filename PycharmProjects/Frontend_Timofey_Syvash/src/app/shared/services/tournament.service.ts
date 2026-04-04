import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Tournament {
  id: number;
  name: string;
  game: string;
  startDate: Date;
  maxPlayers: number;
  currentPlayers: number;
  status: 'upcoming' | 'ongoing' | 'completed';
}

@Injectable({
  providedIn: 'root'
})
export class TournamentService {
  private apiUrl = '/api/tournaments';

  constructor(private http: HttpClient) {}

  public async getTournaments(): Promise<Tournament[]> {
    return await this.http.get<Tournament[]>(this.apiUrl)
      .toPromise()
      .then((tournaments: Tournament[] | undefined) => {
        if (tournaments) {
          return tournaments;
        }
        return [];
      });
  }
}