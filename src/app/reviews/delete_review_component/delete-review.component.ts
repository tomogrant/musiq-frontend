import { Component, Input } from "@angular/core";
import { ReviewService } from "../review.service";
import { ReviewListComponent } from "../review-list.component";


    @Component({
        selector: 'app-delete-review',
        standalone: true,
        templateUrl: './delete-review.component.html',
        styleUrls: ['./delete-review.component.css']
    })

    export class DeleteReviewComponent{
        @Input() reviewId: string = '';

        constructor(private reviewService: ReviewService, private reviewListComponent: ReviewListComponent){}

        onClick(): void {
            this.reviewService.deleteReviews(this.reviewId);
        }
}