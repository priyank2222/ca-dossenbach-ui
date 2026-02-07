import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Title } from '@angular/platform-browser';

import { Service, SERVICES } from '../../data/services.data';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.css'
})
export class ServiceDetailComponent implements OnInit {
  service?: Service;

  constructor(
    private route: ActivatedRoute,
    private title: Title
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      this.service = SERVICES.find(s => s.id === id);

      if (this.service) {
        this.title.setTitle(
          `${this.service.title} | ABC & Co. Chartered Accountants`
        );
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
