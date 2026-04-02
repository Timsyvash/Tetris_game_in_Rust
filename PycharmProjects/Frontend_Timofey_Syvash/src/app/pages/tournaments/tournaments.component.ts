import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TournamentService, Tournament } from '../../shared/services/tournament.service';
import { AuthService } from '../../shared/services/auth.service';

@Component({
  selector: 'app-tournaments',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tournaments.component.html',
  styleUrls: ['./tournaments.component.scss']
})
export class TournamentsComponent implements OnInit {
  tournaments: Tournament[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private tournamentService: TournamentService,
    private authService: AuthService
  ) {}

  public async ngOnInit(): Promise<void> {
    await this.loadTournaments();
  }

  public async loadTournaments(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      this.tournaments = await this.tournamentService.getTournaments();
    } catch (error: any) {
      this.errorMessage = error.message || 'Не вдалося завантажити турніри';
    } finally {
      this.isLoading = false;
    }
  }

  public async joinTournament(tournamentId: number): Promise<void> {
    try {
      await this.tournamentService.joinTournament(tournamentId);
      await this.loadTournaments();
      alert('Successfully joined the tournament!');
    } catch (error: any) {
      alert(error.message || 'Не вдалося приєднатися до турніру');
    }
  }

  public getStatusClass(status: string): string {
    switch(status) {
      case 'upcoming': return 'status-upcoming';
      case 'ongoing': return 'status-ongoing';
      case 'completed': return 'status-completed';
      default: return '';
    }
  }

  public getStatusText(status: string): string {
    switch(status) {
      case 'upcoming': return 'Майбутній';
      case 'ongoing': return 'В процесі';
      case 'completed': return 'Завершений';
      default: return status;
    }
  }
}