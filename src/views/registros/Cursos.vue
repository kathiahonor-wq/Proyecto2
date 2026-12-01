<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Cursos</ion-title>
        <ion-buttons slot="end">
          <ion-button class="home-button" aria-label="Volver al inicio" @click="volverInicio">
            <ion-icon :icon="arrowBackOutline" slot="start" />
            Inicio
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding courses-content">
      <main class="courses-page">
        <section class="page-heading">
          <div>
            <p class="eyebrow">GESTIÓN ACADÉMICA</p>
            <h1>Cursos</h1>
            <p class="page-description">Consulta los niveles y paralelos disponibles.</p>
          </div>
        </section>

        <section v-if="!nivelSeleccionado" class="level-section">
          <div class="section-heading">
            <h2>Niveles académicos</h2>
            <div class="level-actions">
              <span>{{ niveles.length }} niveles</span>
              <ion-button class="report-button" @click="abrirReporte">
                <ion-icon :icon="documentTextOutline" slot="start" />
                Reporte de cursos
              </ion-button>
            </div>
          </div>

          <div class="level-grid">
            <ion-card
              v-for="nivel in niveles"
              :key="nivel.id"
              class="level-card"
              :class="`level-${nivel.id}`"
              button
              @click="seleccionarNivel(nivel)"
            >
              <ion-card-content>
                <div class="level-icon">
                  <ion-icon :icon="nivel.icono" />
                </div>
                <div class="level-info">
                  <h3>{{ nivel.nombre }}</h3>
                  <span>{{ nivel.cantidad }}</span>
                </div>
                <ion-button class="level-open-button" fill="clear" @click.stop="seleccionarNivel(nivel)">
                  Ver cursos
                  <ion-icon :icon="chevronForwardOutline" slot="end" />
                </ion-button>
              </ion-card-content>
            </ion-card>
          </div>
        </section>

        <section v-else class="courses-section">
          <div class="courses-toolbar">
            <ion-button fill="clear" class="back-button" @click="volverANiveles">
              <ion-icon :icon="arrowBackOutline" slot="start" />
              Volver a niveles
            </ion-button>
            <div>
              <h2>{{ nivelSeleccionado.nombre }}</h2>
            </div>
            <ion-button class="add-course-button" @click="abrirFormularioCurso">
              <ion-icon :icon="addOutline" slot="start" />
              Agregar curso
            </ion-button>
          </div>

          <div v-if="nivelSeleccionado.cursos.length" class="course-grid">
            <ion-card
              v-for="curso in nivelSeleccionado.cursos"
              :key="curso.id"
              class="course-card"
              :class="`parallel-${curso.paralelo.toLowerCase()}-card`"
              :style="{ '--course-accent': curso.color }"
            >
              <ion-card-content>
                <div class="course-card-heading">
                  <div class="course-icon">
                    <ion-icon :icon="schoolOutline" />
                  </div>
                  <ion-badge :class="`parallel-${curso.paralelo.toLowerCase()}`">
                    Paralelo {{ curso.paralelo }}
                  </ion-badge>
                </div>
                <h3>{{ curso.nombre }}</h3>
                <p>{{ nivelSeleccionado.nombre }}</p>
              </ion-card-content>
            </ion-card>
          </div>

          <section v-else class="empty-level">
            <div class="empty-icon">
              <ion-icon :icon="schoolOutline" />
            </div>
            <h3>No hay cursos registrados</h3>
            <p>Este nivel aún no tiene cursos disponibles.</p>
          </section>
        </section>
      </main>
    </ion-content>

    <ion-modal class="course-modal" :is-open="formularioAbierto" @didDismiss="cerrarFormularioCurso">
      <ion-header>
        <ion-toolbar>
          <ion-title>Agregar cursos</ion-title>
          <ion-buttons slot="end">
            <ion-button aria-label="Cerrar formulario" @click="cerrarFormularioCurso">
              <ion-icon :icon="closeOutline" />
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <form class="course-form" @submit.prevent="guardarCursos">
          <p class="form-description">Selecciona uno o varios grados y paralelos para este nivel.</p>

          <ion-select
            v-model="gradosSeleccionados"
            label="Grados"
            label-placement="stacked"
            fill="outline"
            interface="alert"
            multiple
            cancel-text="Cancelar"
            ok-text="Aceptar"
            placeholder="Selecciona los grados"
          >
            <ion-select-option v-for="grado in gradosDisponibles" :key="grado" :value="grado">
              {{ grado }}
            </ion-select-option>
          </ion-select>

          <ion-select
            v-model="paralelosSeleccionados"
            label="Paralelos"
            label-placement="stacked"
            fill="outline"
            interface="alert"
            multiple
            cancel-text="Cancelar"
            ok-text="Aceptar"
            placeholder="Selecciona los paralelos"
          >
            <ion-select-option v-for="paralelo in paralelosDisponibles" :key="paralelo" :value="paralelo">
              Paralelo {{ paralelo }}
            </ion-select-option>
          </ion-select>

          <p v-if="errorCurso" class="form-error" role="alert">{{ errorCurso }}</p>

          <div class="form-actions">
            <ion-button type="button" fill="clear" color="medium" @click="cerrarFormularioCurso"> Cancelar </ion-button>
            <ion-button class="add-course-button" type="submit">
              <ion-icon :icon="addOutline" slot="start" />
              Agregar
            </ion-button>
          </div>
        </form>
      </ion-content>
    </ion-modal>

    <ion-modal class="report-modal" :is-open="reporteAbierto" @didDismiss="cerrarReporte">
      <ion-header>
        <ion-toolbar>
          <ion-title>Reporte de cursos</ion-title>
          <ion-buttons slot="end">
            <ion-button aria-label="Cerrar reporte" @click="cerrarReporte">
              <ion-icon :icon="closeOutline" />
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <div class="report-content">
          <p class="report-description">Resumen general de los cursos registrados.</p>
          <div class="report-summary">
            <article>
              <strong>{{ totalNiveles }}</strong>
              <span>Niveles</span>
            </article>
            <article>
              <strong>{{ totalCursos }}</strong>
              <span>Cursos</span>
            </article>
            <article>
              <strong>4</strong>
              <span>Paralelos</span>
            </article>
          </div>

          <div class="report-list">
            <article v-for="nivel in niveles" :key="nivel.id" class="report-row">
              <div class="report-level">
                <div class="report-icon">
                  <ion-icon :icon="nivel.icono" />
                </div>
                <div>
                  <h3>{{ nivel.nombre }}</h3>
                  <p>{{ nivel.descripcion }}</p>
                </div>
              </div>
              <strong>{{ nivel.cursos.length }} cursos</strong>
            </article>
          </div>
        </div>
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
  IonModal,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import {
  addOutline,
  arrowBackOutline,
  chevronForwardOutline,
  closeOutline,
  documentTextOutline,
  libraryOutline,
  schoolOutline,
} from 'ionicons/icons';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

interface Curso {
  id: string;
  nombre: string;
  paralelo: 'A' | 'B' | 'C' | 'D';
  color: string;
}

interface Nivel {
  id: 'primaria' | 'secundaria';
  nombre: string;
  descripcion: string;
  cantidad: string;
  icono: string;
  cursos: Curso[];
}

const niveles = ref<Nivel[]>([
  {
    id: 'primaria',
    nombre: 'Primaria',
    descripcion: 'Nivel primario',
    cantidad: '0 cursos registrados',
    icono: schoolOutline,
    cursos: [],
  },
  {
    id: 'secundaria',
    nombre: 'Secundaria',
    descripcion: 'Nivel secundario',
    cantidad: '0 cursos registrados',
    icono: libraryOutline,
    cursos: [],
  },
]);

const router = useRouter();
const nivelSeleccionado = ref<Nivel | null>(null);
const reporteAbierto = ref(false);
const formularioAbierto = ref(false);
const gradosSeleccionados = ref<string[]>([]);
const paralelosSeleccionados = ref<Array<'A' | 'B' | 'C' | 'D'>>([]);
const errorCurso = ref('');
const gradosDisponibles = ['Primero', 'Segundo', 'Tercero', 'Cuarto', 'Quinto', 'Sexto'];
const paralelosDisponibles: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

const colorCurso = (indice: number) => {
  const tono = (indice * 137.508 + 222) % 360;
  return `hsl(${tono.toFixed(0)} 55% 48%)`;
};

const totalNiveles = computed(() => niveles.value.length);
const totalCursos = computed(() => niveles.value.reduce((total, nivel) => total + nivel.cursos.length, 0));

const volverInicio = () => router.push('/home');
const seleccionarNivel = (nivel: Nivel) => {
  nivelSeleccionado.value = nivel;
};
const volverANiveles = () => {
  nivelSeleccionado.value = null;
};
const actualizarCantidad = (nivel: Nivel) => {
  nivel.cantidad =
    nivel.cursos.length === 0
      ? '0 cursos registrados'
      : `${nivel.cursos.length} ${nivel.cursos.length === 1 ? 'curso registrado' : 'cursos registrados'}`;
};
const abrirFormularioCurso = () => {
  gradosSeleccionados.value = [];
  paralelosSeleccionados.value = [];
  errorCurso.value = '';
  formularioAbierto.value = true;
};
const cerrarFormularioCurso = () => {
  formularioAbierto.value = false;
  errorCurso.value = '';
};
const guardarCursos = () => {
  if (!nivelSeleccionado.value) return;

  if (!gradosSeleccionados.value.length || !paralelosSeleccionados.value.length) {
    errorCurso.value = 'Selecciona al menos un grado y un paralelo.';
    return;
  }

  gradosSeleccionados.value.forEach((grado) => {
    paralelosSeleccionados.value.forEach((paralelo) => {
      const id = `${nivelSeleccionado.value?.id}-${grado}-${paralelo}`;
      const existe = nivelSeleccionado.value?.cursos.some((curso) => curso.id === id);

      if (!existe) {
        nivelSeleccionado.value?.cursos.push({
          id,
          nombre: `${grado} "${paralelo}"`,
          paralelo,
          color: colorCurso(nivelSeleccionado.value.cursos.length),
        });
      }
    });
  });

  actualizarCantidad(nivelSeleccionado.value);
  cerrarFormularioCurso();
};
const abrirReporte = () => {
  reporteAbierto.value = true;
};
const cerrarReporte = () => {
  reporteAbierto.value = false;
};
</script>

<style scoped>
.courses-content {
  --background: #f7f8fc;
}

.courses-page {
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
  text-transform: uppercase;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 0;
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

.home-button,
.report-button {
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

.section-heading,
.courses-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.section-heading h2,
.courses-toolbar h2 {
  margin: 0;
  color: #252b40;
  font-size: 1.25rem;
}

.section-heading span {
  color: #697187;
  font-size: 0.86rem;
  font-weight: 600;
}

.level-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.level-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.level-card {
  margin: 0;
  border: 1px solid #e9ebf3;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(34, 43, 79, 0.045);
  cursor: pointer;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.level-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px rgba(34, 43, 79, 0.09);
}

.level-card ion-card-content {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  min-height: 150px;
  padding: 22px;
}

.level-icon {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border-radius: 17px;
  background: #edf0ff;
  color: #5967c8;
  font-size: 1.55rem;
}

.level-primaria .level-icon {
  background: #eaf8f1;
  color: #39966b;
}

.level-secundaria .level-icon {
  background: #fff1e8;
  color: #c76d3f;
}

.level-info h3 {
  margin: 0 0 7px;
  color: #252b40;
  font-size: 1.15rem;
}

.level-info p {
  margin: 0 0 12px;
  color: #737b8f;
  font-size: 0.86rem;
  line-height: 1.35;
}

.level-info span {
  color: #5967c8;
  font-size: 0.78rem;
  font-weight: 700;
}

.level-open-button {
  --color: #5967c8;
  --border-radius: 9px;
  font-size: 0.84rem;
  font-weight: 700;
  white-space: nowrap;
}

.courses-toolbar {
  padding: 18px 20px;
  border: 1px solid #e9ebf3;
  border-radius: 17px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(34, 43, 79, 0.045);
}

.courses-toolbar > div {
  flex: 1;
  text-align: center;
}

.courses-toolbar .eyebrow {
  margin-bottom: 3px;
}

.back-button {
  --color: #5967c8;
  margin: 0;
  font-weight: 600;
}

.add-course-button {
  --background: #5967c8;
  --background-hover: #4b59b4;
  --border-radius: 11px;
  --box-shadow: 0 5px 14px rgba(70, 83, 171, 0.18);
  --color: #ffffff;
  --padding-bottom: 11px;
  --padding-end: 15px;
  --padding-start: 15px;
  --padding-top: 11px;
  font-weight: 650;
}

.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: 16px;
}

.course-card {
  margin: 0;
  border: 1px solid #e9ebf3;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(34, 43, 79, 0.045);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.course-card {
  border-top: 4px solid var(--course-accent);
}

.course-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px rgba(34, 43, 79, 0.09);
}

.course-card ion-card-content {
  padding: 20px;
}

.course-card-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 17px;
}

.course-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--course-accent);
  border-radius: 13px;
  background: #f1f3ff;
  color: var(--course-accent);
  font-size: 1.25rem;
}

.course-card ion-badge {
  --background: #edf1ff;
  --color: #5362b9;
  border-radius: 8px;
  padding: 7px 9px;
  font-size: 0.72rem;
  font-weight: 700;
}

.course-card ion-badge.parallel-b {
  --background: #edf8f1;
  --color: #3f8661;
}

.course-card ion-badge.parallel-c {
  --background: #fff3e8;
  --color: #b96b38;
}

.course-card ion-badge.parallel-d {
  --background: #fbeef5;
  --color: #ad5d82;
}

.course-card h3 {
  margin: 0 0 5px;
  color: #252b40;
  font-size: 1.05rem;
}

.course-card p {
  margin: 0;
  color: #81879a;
  font-size: 0.82rem;
}

.empty-level {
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

.empty-level h3 {
  margin: 18px 0 4px;
  color: #252b40;
  font-size: 1.2rem;
}

.empty-level p {
  margin: 0;
  color: #737b8f;
}

.course-modal {
  --backdrop-opacity: 0.42;
  --border-radius: 20px;
  --height: min(530px, calc(100% - 32px));
  --width: min(520px, calc(100% - 32px));
}

.course-form {
  display: grid;
  gap: 18px;
  max-width: 460px;
  margin: 14px auto;
}

.form-description {
  margin: 0 0 4px;
  color: #737b8f;
  line-height: 1.5;
}

.course-form ion-select {
  --background: #ffffff;
  --border-color: #dfe3ed;
  --border-radius: 10px;
  --highlight-color-focused: #5967c8;
  min-height: 64px;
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

.report-modal {
  --backdrop-opacity: 0.42;
  --border-radius: 20px;
  --height: min(650px, calc(100% - 32px));
  --width: min(620px, calc(100% - 32px));
}

.report-content {
  max-width: 540px;
  margin: 8px auto;
}

.report-description {
  color: #737b8f;
  line-height: 1.5;
}

.report-summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 18px 0;
}

.report-summary article {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 18px 10px;
  border: 1px solid #e9ebf3;
  border-radius: 13px;
  background: #f9faff;
}

.report-summary strong {
  color: #5967c8;
  font-size: 1.35rem;
}

.report-summary span {
  color: #737b8f;
  font-size: 0.78rem;
}

.report-list {
  display: grid;
  gap: 10px;
}

.report-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 13px;
  border: 1px solid #eceef5;
  border-radius: 13px;
  background: #ffffff;
}

.report-row > strong {
  color: #5967c8;
  font-size: 0.82rem;
  white-space: nowrap;
}

.report-level {
  display: flex;
  align-items: center;
  gap: 12px;
}

.report-icon {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: #f0f2ff;
  color: #5967c8;
  font-size: 1.1rem;
}

.report-level h3 {
  margin: 0 0 3px;
  color: #252b40;
  font-size: 0.92rem;
}

.report-level p {
  margin: 0;
  color: #81879a;
  font-size: 0.75rem;
}

@media (max-width: 760px) {
  .level-grid {
    grid-template-columns: 1fr;
  }

  .level-card ion-card-content {
    min-height: 120px;
  }

  .courses-toolbar {
    align-items: flex-start;
  }

  .courses-toolbar > div {
    text-align: right;
  }

  .back-button {
    --padding-start: 0;
  }
}

@media (max-width: 600px) {
  .page-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
    margin-top: 10px;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .level-actions {
    width: 100%;
    justify-content: space-between;
    gap: 8px;
  }

  .report-button {
    flex: 0 0 auto;
  }

  .courses-toolbar {
    flex-wrap: wrap;
  }

  .courses-toolbar > div {
    order: -1;
    width: 100%;
    text-align: left;
  }

  .report-summary {
    grid-template-columns: 1fr;
  }

  .report-row {
    align-items: flex-start;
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
