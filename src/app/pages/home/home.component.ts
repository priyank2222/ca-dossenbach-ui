import { Component, OnInit } from "@angular/core";
import { HeroComponent } from "../../sections/hero/hero.component";
import { MethodsComponent } from "../../sections/methods/methods.component";
import { ContactInfoComponent } from "../../sections/contact-info/contact-info.component";
import { ServicesComponent } from "../../sections/services/services.component";
import { TestimonialsComponent } from "../../sections/testimonials/testimonials.component";

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [
    HeroComponent,
    MethodsComponent,
    ServicesComponent,
    TestimonialsComponent,
    ContactInfoComponent
  ],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {

  ngOnInit(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
