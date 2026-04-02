import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

export interface Tournament {
  id: number;
  name: string;
  game: string;
  startDate: Date;
  endDate: Date;
  maxPlayers: number;
  currentPlayers: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  prizePool: number;
  description: string;
  imageUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TournamentService {
  private apiUrl = `${environment.apiUrl}/tournaments`;

  constructor(private httpClient: HttpClient) {}

  public async getTournaments(): Promise<Tournament[]> {
    return await this.httpClient.get<Tournament[]>(this.apiUrl)
      .toPromise()
      .then((tournaments: Tournament[] | undefined) => {
        if (tournaments) {
          return tournaments;
        }
        return [];
      });
  }

  public async getTournamentById(id: number): Promise<Tournament> {
    return await this.httpClient.get<Tournament>(`${this.apiUrl}/${id}`)
      .toPromise()
      .then((tournament: Tournament | undefined) => {
        if (tournament) {
          return tournament;
        }
        throw new Error('Турнір не знайдено');
      });
  }

  public async joinTournament(tournamentId: number): Promise<any> {
    return await this.httpClient.post(`${this.apiUrl}/${tournamentId}/join`, {})
      .toPromise()
      .then((response: any) => {
        return response;
      });
  }

  public async leaveTournament(tournamentId: number): Promise<any> {
    return await this.httpClient.delete(`${this.apiUrl}/${tournamentId}/leave`)
      .toPromise()
      .then((response: any) => {
        return response;
      });
  }

  public async createTournament(tournamentData: Partial<Tournament>): Promise<Tournament> {
    return await this.httpClient.post<Tournament>(this.apiUrl, tournamentData)
      .toPromise()
      .then((tournament: Tournament | undefined) => {
        if (tournament) {
          return tournament;
        }
        throw new Error('Не вдалося створити турнір');
      });
  }
}