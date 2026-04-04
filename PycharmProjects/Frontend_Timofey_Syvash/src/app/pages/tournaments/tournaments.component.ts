import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TournamentService, Tournament } from '../../shared/services/tournament.service';

@Component({
  selector: 'app-tournaments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tournaments.component.html',
  styleUrls: ['./tournaments.component.css']
})
export class TournamentsComponent implements OnInit {
  tournaments: Tournament[] = [];
  isLoading = true;

  constructor(private tournamentService: TournamentService) {}

  public async ngOnInit(): Promise<void> {
    this.tournaments = await this.tournamentService.getTournaments();
    this.isLoading = false;
  }
}