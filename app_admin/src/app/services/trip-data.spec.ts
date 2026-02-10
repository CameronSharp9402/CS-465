import { TestBed } from '@angular/core/testing';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TripData {
  constructor() {}
}

describe('TripData', () => {
  let service: TripData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
