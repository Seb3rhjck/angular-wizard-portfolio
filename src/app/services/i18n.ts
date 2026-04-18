import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'es' | 'en';

export interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly STORAGE_KEY = 'wizard-preferred-language';
  private readonly supportedLanguages: Language[] = ['es', 'en'];
  
  private readonly translations: Translations = {
    es: {
      // Paso 0
      'step1.title': 'Información Personal',
      'field.fullName': 'Nombre completo',
      'field.fullName.placeholder': 'Ej: Ana López',
      'field.email': 'Correo electrónico',
      'field.email.placeholder': 'ejemplo@correo.com',
      'error.required': 'Este campo es obligatorio.',
      'error.email': 'Ingresa un correo válido.',
      
      // Paso 1
      'step2.title': 'Seguridad',
      'field.password': 'Contraseña',
      'field.confirmPassword': 'Confirmar contraseña',
      'error.password.minLength': 'Mínimo {{min}} caracteres.',
      'error.password.mismatch': 'Las contraseñas no coinciden.',
      
      // Paso 2
      'step3.title': 'Finalizar',
      'field.bio': 'Biografía (opcional)',
      'field.bio.placeholder': 'Cuéntanos sobre ti...',
      'field.terms': 'Acepto los términos y condiciones',
      'error.terms.required': 'Debes aceptar los términos.',
      'error.bio.maxLength': 'Máximo {{max}} caracteres.',
      
      // Navegación
      'btn.back': '← Atrás',
      'btn.next': 'Siguiente →',
      'btn.submit': '✅ Registrar',
      'progress.step': 'Paso',
      
      // Idioma
      'lang.switch': 'Cambiar idioma',
      'lang.es': 'Español',
      'lang.en': 'English'
    },
    en: {
      // Paso 0
      'step1.title': 'Personal Information',
      'field.fullName': 'Full name',
      'field.fullName.placeholder': 'Ex: Jane Doe',
      'field.email': 'Email address',
      'field.email.placeholder': 'example@email.com',
      'error.required': 'This field is required.',
      'error.email': 'Please enter a valid email.',
      
      // Paso 1
      'step2.title': 'Security',
      'field.password': 'Password',
      'field.confirmPassword': 'Confirm password',
      'error.password.minLength': 'Minimum {{min}} characters.',
      'error.password.mismatch': 'Passwords do not match.',
      
      // Paso 2
      'step3.title': 'Finalize',
      'field.bio': 'Bio (optional)',
      'field.bio.placeholder': 'Tell us about yourself...',
      'field.terms': 'I accept the terms and conditions',
      'error.terms.required': 'You must accept the terms.',
      'error.bio.maxLength': 'Maximum {{max}} characters.',
      
      // Navegación
      'btn.back': '← Back',
      'btn.next': 'Next →',
      'btn.submit': '✅ Register',
      'progress.step': 'Step',
      
      // Idioma
      'lang.switch': 'Switch language',
      'lang.es': 'Spanish',
      'lang.en': 'English'
    }
  };

  private currentLanguage = new BehaviorSubject<Language>(this.getStoredLanguage());
  
  language$: Observable<Language> = this.currentLanguage.asObservable();

  constructor() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      const browserLang = navigator.language.split('-')[0] as Language;
      if (this.supportedLanguages.includes(browserLang)) {
        this.setLanguage(browserLang);
      }
    }
  }

  translate(key: string, params?: Record<string, string | number>): string {
    const lang = this.currentLanguage.value;
    let text = this.translations[lang]?.[key] ?? key;
    
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(`{{${k}}}`, String(v));
      });
    }
    return text;
  }

  setLanguage(lang: Language): void {
    if (!this.supportedLanguages.includes(lang)) return;
    localStorage.setItem(this.STORAGE_KEY, lang);
    this.currentLanguage.next(lang);
  }

  private getStoredLanguage(): Language {
    const stored = localStorage.getItem(this.STORAGE_KEY) as Language;
    return this.supportedLanguages.includes(stored) ? stored : 'es';
  }

  getSupportedLanguages(): { code: Language; label: string }[] {
    return this.supportedLanguages.map(code => ({
      code,
      label: this.translations[code]?.[`lang.${code}`] ?? code.toUpperCase()
    }));
  }
}