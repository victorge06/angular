import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-b',
  standalone: true,
  imports: [],
  template: `
    <p>
      B works!
    </p>
  `,
  styles: ``,
})
export class B implements OnInit {

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    const info = this.route.snapshot.paramMap;
    console.log(info);

    const id = info.get('id');
    const page = info.get('page');
    console.log('id:', id, 'page:', page);
  }
}
