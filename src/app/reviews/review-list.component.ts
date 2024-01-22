import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IReview, IReviewNoId } from './IReview';
import { ReviewService } from './review.service';
import { StarComponent } from '../shared/star_component/star.component';
import { DeleteReviewComponent } from './delete_review_component/delete-review.component';
import { PerformanceService } from '../performances/performance.service';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button'
import { IPerformance } from '../performances/IPerformance';

@Component({
standalone: true,
imports:[CommonModule, FormsModule, StarComponent, DeleteReviewComponent, MatSelectModule, MatInputModule, MatFormFieldModule, MatButtonModule],
templateUrl: './review-list.component.html',
styleUrls: ['./review-list.component.css']
})

export class ReviewListComponent implements OnInit{
    pageTitle = 'Reviews';
    defaultInputFieldColour = '#ed9fed';
    errorInputFieldColour = 'rosybrown';

    newReview: IReviewNoId = {performanceId: 0, title: 'Enter title', text: 'Enter text', rating: 5};

    performances: IPerformance[] = [];

    performanceName = 'Test';

    reviews: IReview[] = [];
    filteredReviews: IReview[] = [];

    errorMessage: string = 'Error encountered.';

    inputPerformanceId: number = 0;
    inputTitle: string = '';
    inputText: string = '';

    constructor(private reviewService: ReviewService, private performanceService: PerformanceService){}

    //List filter logic
    private _listFilter: string = '';
    get listFilter(): string{
        return this._listFilter;
    }
    set listFilter(filterString: string){
        this._listFilter = filterString;
        this.filteredReviews = this.performFilter(filterString);//sets filteredReviews array based on realtime input
    }

    ngOnInit(): void {
        this.displayReviews();
    }

    getPerformances(){
        this.performanceService.getPerformances().subscribe({
            next: receivedPerformances => {
                this.performances = receivedPerformances;
            },
            error: error => this.errorMessage = error
        });
    }

    displayReviews(){
        this.reviewService.getReviews().subscribe({
            next: receivedReviews => {
                this.reviews = receivedReviews;
                this.filteredReviews = this.reviews.sort();
                this.getPerformances();
            },
            error: error => this.errorMessage = error
        });
    }

    getPerformanceName(reviewId: number): string {
    
        let performanceName: string = '';

        this.performances.forEach((performance) =>{
            if (performance.id == this.filteredReviews[reviewId].performanceId){
                performanceName = performance.name;
            }
        })

        return performanceName;
    }

    performFilter(input: string): IReview[]{
        input = input.toLocaleLowerCase();
        return this.reviews.filter(
            (review: IReview) => 
            review.id.toLocaleLowerCase().includes(input) ||
            review.title.toLocaleLowerCase().includes(input) ||
            review.text.toLocaleLowerCase().includes(input)
            );
    }

    setEditable(i: number): void{
        //Closes editing for other reviews and sets this review to editable.
        this.setEditModeFalse();
        this.filteredReviews[i].editMode = true;

        //Sets data in input fields with two-way binding.
        this.inputPerformanceId = this.filteredReviews[i].performanceId;
        this.inputTitle = this.filteredReviews[i].title;
        this.inputText = this.filteredReviews[i].text;
    }

    submitEdit(i: number): void{
        //On submit edit, assigns review values to input values.
        console.log("Performance ID is: " + this.inputPerformanceId);
        if (this.inputPerformanceId != null &&
             this.inputPerformanceId > 0 &&
             this.inputText != '' &&
             this.inputTitle != ''){

                this.filteredReviews[i].performanceId = this.inputPerformanceId;
                this.filteredReviews[i].title = this.inputTitle;
                this.filteredReviews[i].text = this.inputText;

                //Saves review in database then disables editing. 
                this.reviewService.putReview(this.filteredReviews[i]);
                this.setEditModeFalse();
             }

        else {
            console.log('Invalid input.')
        };
    }

    setEditModeFalse(){
        this.filteredReviews.forEach(review => review.editMode = false);
    }

    postReview(){
        this.reviewService.postReview(this.newReview);
    }
}