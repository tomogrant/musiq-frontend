import { Injectable } from "@angular/core";
import { IReview, IReviewNoId } from "./IReview";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Observable, catchError, tap, throwError } from "rxjs";

@Injectable({providedIn: 'root'})
export class ReviewService{
    private baseUrl = 'http://localhost:9292/reviews';


    constructor(private httpClient: HttpClient){}

    //GET ALL REVIEWS
    getReviews(): Observable<IReview[]>{//Gets an observable of type IReview[]. Can be accessed and subscribed to by other classes to access data. 
        return this.httpClient.get<IReview[]>(this.baseUrl)
        .pipe(tap(data => console.log('All data got: ' + JSON.stringify(data))),
        catchError(this.errorHandler));
    }

    //POST REVIEW
    postReview(review: IReviewNoId): void{
        this.httpClient.post<IReviewNoId>(this.baseUrl + '/post', review).subscribe({
            next: data => console.log(data + " with ID " + review.id + " posted.")
        }), catchError(this.errorHandler), location.reload();

    }

    //PUT REVIEW
    putReview(review: IReview): void{
        this.httpClient.put<IReview>(this.baseUrl + '/put', review).subscribe({
            next: data => console.log(data + " with ID " + review.id + " put.")
        }), catchError(this.errorHandler);
    }

    //DELETE REVIEW BY ID
    deleteReviews(id: string): void{
        this.httpClient.delete(this.baseUrl + '/deletebyid/' + id).subscribe({
            next: data => console.log(data + " with ID " + id + " deleted.")
        }), catchError(this.errorHandler), location.reload();
    }

    private errorHandler (error: HttpErrorResponse){
        let errorMessage = 'error';
        return throwError(() => errorMessage);

    }
}