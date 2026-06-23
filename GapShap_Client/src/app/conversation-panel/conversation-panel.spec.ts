import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConversationPanel } from './conversation-panel';

describe('ConversationPanel', () => {
  let component: ConversationPanel;
  let fixture: ComponentFixture<ConversationPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConversationPanel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConversationPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
