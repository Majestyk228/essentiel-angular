import { Component } from '@angular/core';
import { DataService } from '../data.service';
import { NgFor } from '@angular/common';
import { ArticleComponent } from '../article/article.component';
import { HttpClient } from '@angular/common/http';

@Component({
	selector: 'app-liste',
	standalone: true,
	imports: [NgFor, ArticleComponent],
	templateUrl: './liste.component.html',
	styleUrl: './liste.component.css'
})
export class ListeComponent {

	message: string = "";
	liste: any = [];

	constructor(private dataService: DataService) {

	}

	ngOnInit() {
		this.getList();
	}

	onAffiche(arg: string) {
		return this.message = "Merci d'avoir voté pour l'article " + arg;
	}

	getList() {
		this.dataService.getListFromServer().subscribe(liste => { this.liste = liste; });
	}
}
