import { Component, OnChanges, Input, EventEmitter, Output } from "@angular/core";
import { ReviewService } from "../../reviews/review.service";
import { IReview } from "../../reviews/IReview";

@Component({
    selector: 'app-star',
    standalone: true,
    templateUrl: './star.component.html',
    styleUrls: ['./star.component.css']
})

export class StarComponent implements OnChanges{
    @Input() review: IReview = {id: "", performanceId: 0, title: "", text: "", rating: 0, editMode: false};
    cropWidth: number = 75;
    initialCropWidth = this.cropWidth;
    @Output() ratingClicked: EventEmitter<number> = new EventEmitter<number>();

    constructor(private reviewService: ReviewService){}

    ngOnChanges(): void {
        this.setCropWidth();
    } 

    onClick(): void{
        if (this.review.rating == 5){
            this.review.rating = 0.5;
        }
        else{
            this.review.rating = this.review.rating + 0.5;
        };

        this.reviewService.putReview(this.review);

        this.setCropWidth();

        this.ratingClicked.emit(1);
    }

    setCropWidth(): void{
        this.cropWidth = this.review.rating * 75/5;
    }
}