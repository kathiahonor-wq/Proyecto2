<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Estudiantes</ion-title>
        <ion-buttons slot="end">
          <ion-button class="home-button" aria-label="Volver al inicio" @click="volverInicio">
            <ion-icon :icon="arrowBackOutline" slot="start" />
            Inicio
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding students-content">
      <main class="students-page">
        <section class="page-heading">
          <div>
            <p class="eyebrow">PORTAL ACADÉMICO</p>
            <h1>Estudiantes</h1>
            <p class="page-description">Consulta y organiza la información de tus estudiantes.</p>
          </div>
          <div class="heading-actions">
            <span class="student-count">
              <ion-icon :icon="peopleOutline" />
              {{ estudiantes.length }} {{ estudiantes.length === 1 ? 'estudiante' : 'estudiantes' }}
            </span>
            <ion-button class="add-button" @click="abrirModal">
              <ion-icon :icon="personAddOutline" slot="start" />
              Nuevo estudiante
            </ion-button>
          </div>
        </section>

        <section v-if="estudiantes.length" class="student-grid" aria-label="Estudiantes registrados">
          <ion-card v-for="estudiante in estudiantes" :key="estudiante.id" class="student-card">
            <ion-card-content>
              <div class="student-card-heading">
                <div class="student-avatar">{{ iniciales(estudiante.nombre) }}</div>
                <ion-badge class="course-badge">{{ estudiante.curso }}</ion-badge>
              </div>
              <h2>{{ estudiante.nombre }}</h2>
              <div class="student-detail">
                <ion-icon :icon="mailOutline" />
                <span>{{ estudiante.correo }}</span>
              </div>
            </ion-card-content>
          </ion-card>
        </section>

        <section v-else class="empty-state">
          <div class="empty-icon">
            <ion-icon :icon="peopleOutline" />
          </div>
          <h2>Aún no hay estudiantes</h2>
          <p>Agrega el primer estudiante para comenzar tu registro.</p>
          <ion-button fill="outline" @click="abrirModal">
            <ion-icon :icon="personAddOutline" slot="start" />
            Agregar estudiante
          </ion-button>
        </section>
      </main>
    </ion-content>

    <ion-modal class="student-modal" :is-open="modalAbierto" @didDismiss="cerrarModal">
      <ion-header>
        <ion-toolbar>
          <ion-title>Nuevo estudiante</ion-title>
          <ion-buttons slot="end">
            <ion-button aria-label="Cerrar ventana" @click="cerrarModal">
              <ion-icon :icon="closeOutline" />
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <form class="student-form" @submit.prevent="agregarEstudiante">
          <p class="form-description">Ingresa los datos básicos para agregarlo al directorio.</p>
          <ion-input
            v-model="nuevoEstudiante.nombre"
            label="Nombre completo"
            label-placement="stacked"
            fill="outline"
            autocomplete="name"
            required
          />
          <ion-input
            v-model="nuevoEstudiante.correo"
            label="Correo electrónico"
            label-placement="stacked"
            fill="outline"
            type="email"
            autocomplete="email"
            required
          />
          <ion-input
            v-model="nuevoEstudiante.curso"
            label="Curso"
            label-placement="stacked"
            fill="outline"
            required
          />
          <p v-if="errorFormulario" class="form-error" role="alert">{{ errorFormulario }}</p>
          <div class="form-actions">
            <ion-button type="button" fill="clear" color="medium" @click="cerrarModal">
              Cancelar
            </ion-button>
            <ion-button class="add-button" type="submit">
              <ion-icon :icon="personAddOutline" slot="start" />
              Guardar estudiante
            </ion-button>
          </div>
        </form>
      </ion-content>
    </ion-modal>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonModal,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import {
  arrowBackOutline,
  closeOutline,
  mailOutline,
  peopleOutline,
  personAddOutline,
} from 'ionicons/icons';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

interface Estudiante {
  id: number;
  nombre: string;
  correo: string;
  curso: string;
}

const router = useRouter();
const estudiantes = ref<Estudiante[]>([]);
const modalAbierto = ref(false);
const errorFormulario = ref('');
let siguienteId = 1;

const nuevoEstudiante = ref({
  nombre: '',
  correo: '',
  curso: '',
});

const volverInicio = () => router.push('/home');

const abrirModal = () => {
  errorFormulario.value = '';
  modalAbierto.value = true;
};

const cerrarModal = () => {
  modalAbierto.value = false;
  errorFormulario.value = '';
};

const agregarEstudiante = () => {
  const estudiante = {
    nombre: nuevoEstudiante.value.nombre.trim(),
    correo: nuevoEstudiante.value.correo.trim(),
    curso: nuevoEstudiante.value.curso.trim(),
  };

  if (!estudiante.nombre || !estudiante.correo || !estudiante.curso) {
    errorFormulario.value = 'Completa todos los campos para guardar el estudiante.';
    return;
  }

  estudiantes.value.push({ id: siguienteId++, ...estudiante });
  nuevoEstudiante.value = { nombre: '', correo: '', curso: '' };
  cerrarModal();
};

const iniciales = (nombre: string) =>
  nombre
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0))
    .join('')
    .toUpperCase();
</script>

<style scoped>
.students-content {
  --background: #f7f8fc;
}

.students-page {
  max-width: 1160px;
  margin: 0 auto;
}

.page-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  margin: 24px 0 30px;
}

.eyebrow {
  margin: 0 0 8px;
  color: #626fc7;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.13em;
}

h1 {
  margin: 0;
  color: #20263a;
  font-size: clamp(1.7rem, 4vw, 2.2rem);
  font-weight: 700;
  letter-spacing: -0.035em;
}

.page-description {
  margin: 8px 0 0;
  color: #737b8f;
  font-size: 0.96rem;
}

.heading-actions {
  display: flex;
  align-items: center;
  gap: 18px;
}

.student-count {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #697187;
  font-size: 0.88rem;
  font-weight: 600;
  white-space: nowrap;
}

.student-count ion-icon {
  color: #6672c9;
  font-size: 1.15rem;
}

.home-button,
.add-button {
  --background: #5967c8;
  --background-hover: #4b59b4;
  --border-radius: 11px;
  --box-shadow: 0 5px 14px rgba(70, 83, 171, 0.2);
  --color: #ffffff;
  --padding-bottom: 12px;
  --padding-end: 17px;
  --padding-start: 17px;
  --padding-top: 12px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.home-button {
  --padding-bottom: 8px;
  --padding-end: 12px;
  --padding-start: 12px;
  --padding-top: 8px;
  margin-inline-end: 8px;
}

.student-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));
  gap: 20px;
}

.student-card {
  margin: 0;
  border: 1px solid #e9ebf3;
  border-radius: 17px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(34, 43, 79, 0.045);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.student-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px rgba(34, 43, 79, 0.09);
}

.student-card ion-card-content {
  padding: 23px;
}

.student-card-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 19px;
}

.student-avatar {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 50px;
  height: 50px;
  border: 1px solid #e1e5fb;
  border-radius: 16px;
  background: linear-gradient(145deg, #f1f3ff, #e8ebfb);
  color: #5967c8;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.course-badge {
  --background: #f0f3ff;
  --color: #5362b9;
  max-width: 65%;
  padding: 7px 10px;
  border: 1px solid #e5e9fb;
  border-radius: 9px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: normal;
}

.student-card h2 {
  margin: 0 0 16px;
  color: #252b40;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.student-detail {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 10px;
  color: #70788b;
  font-size: 0.9rem;
  overflow-wrap: anywhere;
}

.student-detail ion-icon {
  flex: 0 0 auto;
  color: #7781c4;
  font-size: 1.05rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 58px 20px;
  border: 1px solid #e8eaf2;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.78);
  text-align: center;
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border: 1px solid #e1e5fb;
  border-radius: 18px;
  background: #f0f2ff;
  color: #6672c9;
  font-size: 1.7rem;
}

.empty-state h2 {
  margin: 18px 0 4px;
  color: #252b40;
  font-size: 1.2rem;
}

.empty-state p {
  margin: 0 0 19px;
  color: #737b8f;
}

.student-modal {
  --backdrop-opacity: 0.42;
  --border-radius: 20px;
  --height: min(610px, calc(100% - 32px));
  --width: min(540px, calc(100% - 32px));
}

.student-form {
  display: grid;
  gap: 20px;
  max-width: 480px;
  margin: 14px auto;
}

.form-description {
  margin: 0 0 4px;
  color: #737b8f;
  line-height: 1.5;
}

.student-form ion-input {
  --background: #ffffff;
  --border-color: #dfe3ed;
  --border-radius: 10px;
  --highlight-color-focused: #5967c8;
  --placeholder-color: #9aa1b1;
}

.form-error {
  margin: 0;
  color: #bd3b4b;
  font-size: 0.9rem;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

@media (max-width: 600px) {
  .page-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
    margin-top: 10px;
  }

  .heading-actions {
    width: 100%;
    justify-content: space-between;
    gap: 10px;
  }

  .student-count {
    font-size: 0.82rem;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .form-actions ion-button {
    width: 100%;
    margin-inline: 0;
  }
}
</style>
