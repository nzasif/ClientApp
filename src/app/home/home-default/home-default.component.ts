import { Component, OnInit } from '@angular/core';
import { TopDrs } from '../models/dr-search-models';
import { DrSearchService } from '../services/dr-search.service';
import { homeRoutes } from '../constants';

@Component({
  selector: 'app-home-default',
  templateUrl: './home-default.component.html',
  styleUrls: ['./home-default.component.scss']
})
export class HomeDefaultComponent implements OnInit {

  constructor(
    private drSearch: DrSearchService
  ) { }

  ngOnInit(): void {
  }
}
