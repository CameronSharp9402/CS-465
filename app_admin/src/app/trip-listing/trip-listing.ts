import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { Trip } from '../models/trip';
import { TripData} from '../services/trip-data';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';


@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCard],
  templateUrl: './trip-listing.html',
  styleUrls: ['./trip-listing.css']
})

export class TripListing implements OnInit, OnDestroy {
  
  trips: Trip[] = [];
  message: string = '';
  private destroy$ = new Subject<void>();

  constructor(private tripData: TripData, private router: Router, private cdr: ChangeDetectorRef) {
    console.log('trip-listing constructor');
   }
   
   public addTrip(): void {
    this.router.navigate(['add-trip']);
   }

   private getStuff(): void {
    console.log('getStuff called');
    this.tripData.getTrips()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (value: any) => {
          console.log('Trips received:', value);
          this.trips = value;
          this.cdr.detectChanges();
          if(value.length > 0)
          {
            this.message = 'There are ' + value.length + ' trips available';
          }
          else{
            this.message = 'There are no trips retrieved from the database';
          }
          console.log(this.message);
        },
        error: (err: any) => {
          console.error('Error fetching trips:', err);
          this.message = 'Error loading trips from server';
          this.trips = [];
          this.cdr.detectChanges();
        }
      })
    }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}