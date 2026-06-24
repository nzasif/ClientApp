import { Component, OnInit } from '@angular/core';
import { DrSearchService } from '../../services/dr-search.service';
import { PatDrProfileViewModel, DrsSearchResultsModel as DrsSearchResultsModel, TopDrs } from '../../models/dr-search-models';
import { homeRoutes } from '../../constants';

@Component({
  selector: 'app-dr-search',
  templateUrl: './dr-search.component.html',
  styleUrls: ['./dr-search.component.scss']
})
export class DrSearchComponent implements OnInit {

  topDrs: TopDrs[] = [];
  inProcess = false;

  drsSearchResults: DrsSearchResultsModel = null;

  searchfilter = 'drName';
  searchValue: string = null;
  cityName = 'select a city';
  offset = 0;

  searched = false;

  msg: string;
  viewDrDetailUrl = homeRoutes.viewSearchedDrDetailUrl;

  totalResultsFound = 0;

  constructor(
    private drSearchService: DrSearchService
  ) { }

  ngOnInit(): void {
    //  when user came back form detail view to this view
    this.drsSearchResults = JSON.parse(localStorage.getItem('searchedDrs'));

    if (this.drsSearchResults === null) {
      this.drSearchService.getTopDrs(8).subscribe(res => {
        if (res.error === null) {
          this.topDrs = res.result.topTenDrs;
        }
      });
    }
  }

  searchDr() {
    if (this.searchfilter === null || this.searchValue === null || this.cityName === 'select a city') {
      this.msg = 'no values provided';
      return;
    }

    this.searched = true;
    this.inProcess = true;

    this.drSearchService.searchDr(this.searchValue, this.searchfilter, this.cityName, this.offset).subscribe(res => {
      this.inProcess = false;

      if (res.error !== null) {
        this.msg = res.error.message;
        this.drsSearchResults = null;
        return;
      }

      this.drsSearchResults = res.result.drsSearchResults as DrsSearchResultsModel;
      this.totalResultsFound = this.drsSearchResults.totalResultsFound;
      this.searched = false;
      this.msg = '';
    });
  }

  nextResults() {
    if (this.offset + 10 < this.totalResultsFound) {
      this.offset += 10;
      this.searchDr();

      return;
    }
  }

  previousResults() {
    // as offset could be 0,10,20...
    if (this.offset !== 0) {
      this.offset -= 10;
      this.searchDr();

      return;
    }
  }
}
