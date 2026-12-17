import { DomSanitizer } from '@angular/platform-browser';
import { TecnicoService } from './tecnico.service';
import { TECNICO_CONFIG } from './config/tecnico.config';

describe('TecnicoService: enlaces de la evidencia pública', () => {
  it('conserva el contexto del módulo al abrir la demo fuera del iframe', () => {
    const sanitizer = jasmine.createSpyObj<DomSanitizer>('DomSanitizer', ['bypassSecurityTrustResourceUrl']);
    const modules = new TecnicoService(sanitizer).getModulosTecnicos();
    expect(modules.map(module => module.id)).toEqual(['casos', 'roles', 'usuarios']);
    for (const module of modules) {
      const url = new URL(module.demoDirectUrl);
      expect(url.protocol).toBe('https:');
      expect(url.searchParams.get('demo')).toBe(module.id);
      expect(sanitizer.bypassSecurityTrustResourceUrl).toHaveBeenCalledWith(module.demoDirectUrl);
      expect(module.repoUrl).toBe(TECNICO_CONFIG.repos.casos);
    }
  });
});
