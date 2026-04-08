import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-missionfilter',
  standalone: false,
  templateUrl: './missionfilter.html',
  styleUrl: './missionfilter.css'
})
export class Missionfilter {
  @Output() yearSelected = new EventEmitter<string>();

  filterForm = new FormGroup({
    launchYear: new FormControl('')
  });

  years: string[] = [
    '2006', '2007', '2008', '2009', '2010',
    '2011', '2012', '2013', '2014', '2015',
    '2016', '2017', '2018', '2019', '2020'
  ];

  applyFilter(): void {
    const year = this.filterForm.value.launchYear || '';
    this.yearSelected.emit(year);
  }

  clearFilter(): void {
    this.filterForm.reset();
    this.yearSelected.emit('');
  }
}