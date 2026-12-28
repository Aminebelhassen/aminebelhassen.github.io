import { ChangeDetectorRef, Component, ElementRef, inject, viewChild } from '@angular/core';
import { I18nService } from '../../i18n/i18n.service';

interface Project {
  color: string;
  title: string;
  description: string;
  technologies: string[];
  /** Captures de public/projects/ ; la première sert d'aperçu sur la carte. */
  screenshots?: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  readonly i18n = inject(I18nService);

  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  selected?: Project;
  current = 0;

  readonly projects: Project[] = [
    {
      color: 'blue',
      title: 'Module de gestion de projets type Jira',
      description: 'Projets, sprints, backlog, tickets et estimation ; documentation projet et fichiers joints aux tickets ; accès réservé aux membres invités ; notifications de retard par rapport à l’estimation.',
      technologies: ['Angular', 'Spring Boot']
    },
    {
      color: 'green',
      title: 'Module de gestion des congés',
      description: 'Congés payés, sans solde, maladie avec certificat, maternité et paternité, selon les réglementations tunisienne et française.',
      technologies: ['Angular', 'Spring Boot']
    },
    {
      color: 'orange',
      title: 'Formatage CV et matching CV',
      description: 'Extraction des données de CV, avec modification et suppression depuis l’interface Angular ; mise en forme automatique au modèle de la société, avec logo et masquage des coordonnées ; matching et scoring des candidats.',
      technologies: ['Angular', 'Flask', 'OCR', 'LLM', 'RAG', 'Qdrant', 'Elasticsearch'],
      screenshots: ['01', '02', '03', '04', '05'].map(name => `assets/projects/formatage-cv/${name}.jpg`)
    }
  ];

  open(project: Project): void {
    this.selected = project;
    this.current = 0;
    // Le contenu doit être en place avant l'ouverture, pour que le focus aille dans la fenêtre.
    this.changeDetector.detectChanges();
    this.dialog().nativeElement.showModal();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  /** La fenêtre remplit tout l'élément dialog : un clic sur lui-même vient donc du fond. */
  closeOutside(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  move(step: number): void {
    const count = this.selected?.screenshots?.length;
    if (count) this.current = (this.current + step + count) % count;
  }
}
