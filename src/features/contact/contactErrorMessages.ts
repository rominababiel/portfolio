import { ContactRequestError } from '@/services/contactService';

export function getContactErrorMessage(error: unknown): string {
  const code = error instanceof ContactRequestError ? error.code : 'unknown';
  switch (code) {
    case 'invalid-name':
      return 'Escribí tu nombre (entre 2 y 80 caracteres).';
    case 'invalid-email':
      return 'Revisá el email: no parece una dirección válida.';
    case 'invalid-message':
      return 'El mensaje tiene que tener entre 10 y 2000 caracteres.';
    case 'network-error':
      return 'No hay conexión. Probá de nuevo en un momento.';
    default:
      return 'No se pudo enviar el mensaje. Probá de nuevo o escribime por LinkedIn.';
  }
}
