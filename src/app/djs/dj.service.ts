import { Injectable } from "@angular/core";
import { IDj, IDjNoId } from "./IDj";
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Observable, catchError, tap, throwError } from "rxjs";

@Injectable({providedIn: 'root'})
export class DjService{
    private baseUrl = 'http://localhost:9090/djs';


    constructor(private httpClient: HttpClient){}

    //GET ALL PERFORMANCES
    getDjs(): Observable<IDj[]>{//Gets an observable of type IDj[]. Can be accessed and subscribed to by other classes to access data. 
        return this.httpClient.get<IDj[]>(this.baseUrl)
        .pipe(tap(data => console.log('All data got: ' + JSON.stringify(data))),
        catchError(this.errorHandler));
    }

    //POST PERFORMANCE
    postDj(dj: IDjNoId): void{
        this.httpClient.post<IDjNoId>(this.baseUrl + '/post', dj).subscribe({
            next: data => console.log(data + " with ID " + dj.id + " posted.")
        }), catchError(this.errorHandler), location.reload();
    }

    //PUT PERFORMANCE
    putDj(dj: IDj): void{
        this.httpClient.put<IDj>(this.baseUrl + '/put', dj).subscribe({
            next: data => console.log(data + " with ID " + dj.id + " put.")
        }), catchError(this.errorHandler);
    }

    //DELETE PERFORMANCE BY ID
    deleteDj(id: number): void{
        this.httpClient.delete(this.baseUrl + '/delete/' + id).subscribe({
            next: data => console.log(data + " with ID " + id + " deleted.")
        }), catchError(this.errorHandler), location.reload();;
    }

    private errorHandler (error: HttpErrorResponse){
        let errorMessage = 'error';
        return throwError(() => errorMessage);

    }
}