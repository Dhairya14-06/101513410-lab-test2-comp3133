import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Mission, SpacexService } from '../services/spacex.service';

@Component({
  selector: 'app-missionlist',
  standalone: false,
  templateUrl: './missionlist.html',
  styleUrl: './missionlist.css'
})
export class Missionlist implements OnInit {
  missions = signal<Mission[]>([]);
  loading = signal<boolean>(false);
  errorMessage = signal<string>('');
  selectedYear = signal<string>('');

  constructor(
    private spacexService: SpacexService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMissions();
  }

  loadMissions(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.spacexService.getAllMissions().subscribe({
      next: (data) => {
        this.missions.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load missions.');
        this.loading.set(false);
      }
    });
  }

  onYearSelected(year: string): void {
    this.selectedYear.set(year);

    if (!year) {
      this.loadMissions();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.spacexService.getMissionsByYear(year).subscribe({
      next: (data) => {
        this.missions.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to filter missions.');
        this.loading.set(false);
      }
    });
  }

  viewDetails(flightNumber: number): void {
    this.router.navigate(['/mission', flightNumber]);
  }
}