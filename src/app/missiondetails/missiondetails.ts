import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Mission, SpacexService } from '../services/spacex.service';

@Component({
  selector: 'app-missiondetails',
  standalone: false,
  templateUrl: './missiondetails.html',
  styleUrl: './missiondetails.css'
})
export class Missiondetails implements OnInit {
  mission = signal<Mission | null>(null);
  loading = signal<boolean>(false);
  errorMessage = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private spacexService: SpacexService
  ) {}

  ngOnInit(): void {
    const flightNumber = Number(this.route.snapshot.paramMap.get('flight_number'));

    if (flightNumber) {
      this.loadMission(flightNumber);
    } else {
      this.errorMessage.set('Invalid mission ID.');
    }
  }

  loadMission(flightNumber: number): void {
    this.loading.set(true);

    this.spacexService.getMissionByFlightNumber(flightNumber).subscribe({
      next: (data) => {
        this.mission.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load mission details.');
        this.loading.set(false);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}