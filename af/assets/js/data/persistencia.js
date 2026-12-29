/**
 * Camada de persistência.
 *
 * O A&F guarda tudo no dispositivo do utilizador: não há servidor, conta na
 * nuvem nem envio de dados para terceiros. A persistência é um par
 * chave/valor assíncrono, com três implementações:
 *
 *   - IndexedDB (preferida no navegador);
 *   - localStorage (alternativa quando o IndexedDB está indisponível);
 *   - memória (usada nos testes automáticos).
 *
 * Guardamos duas cópias rotativas do conjunto de dados ("actual" e
 * "anterior"), para que uma escrita interrompida não destrua o histórico.
 */

export const CHAVE_ACTUAL = 'af.estado.actual';
export const CHAVE_ANTERIOR = 'af.estado.anterior';

function promessa(pedido) {
  return new Promise((resolve, reject) => {
    pedido.onsuccess = () => resolve(pedido.result);
    pedido.onerror = () => reject(pedido.error);
  });
}

export function criarPersistenciaIndexedDb({ nomeBd = 'af-facturacao', nomeLoja = 'estado' } = {}) {
  let promessaBd = null;

  function abrir() {
    if (promessaBd) return promessaBd;
    promessaBd = new Promise((resolve, reject) => {
      const pedido = indexedDB.open(nomeBd, 1);
      pedido.onupgradeneeded = () => {
        const bd = pedido.result;
        if (!bd.objectStoreNames.contains(nomeLoja)) bd.createObjectStore(nomeLoja);
      };
      pedido.onsuccess = () => resolve(pedido.result);
      pedido.onerror = () => reject(pedido.error);
    });
    return promessaBd;
  }

  async function transaccao(modo, accao) {
    const bd = await abrir();
    return new Promise((resolve, reject) => {
      const tx = bd.transaction(nomeLoja, modo);
      const loja = tx.objectStore(nomeLoja);
      let resultado;
      try {
        resultado = accao(loja);
      } catch (erro) {
        reject(erro);
        return;
      }
      tx.oncomplete = () => resolve(resultado && resultado.__pedido ? resultado.__pedido.result : resultado);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }

  return {
    tipo: 'indexeddb',
    async ler(chave) {
      const bd = await abrir();
      const tx = bd.transaction(nomeLoja, 'readonly');
      const pedido = tx.objectStore(nomeLoja).get(chave);
      const valor = await promessa(pedido);
      return valor ?? null;
    },
    async gravar(chave, valor) {
      const bd = await abrir();
      await new Promise((resolve, reject) => {
        const tx = bd.transaction(nomeLoja, 'readwrite');
        tx.objectStore(nomeLoja).put(valor, chave);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    },
    async remover(chave) {
      const bd = await abrir();
      await new Promise((resolve, reject) => {
        const tx = bd.transaction(nomeLoja, 'readwrite');
        tx.objectStore(nomeLoja).delete(chave);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    },
  };
}

export function criarPersistenciaLocalStorage(armazenamento = globalThis.localStorage) {
  return {
    tipo: 'localstorage',
    async ler(chave) {
      const bruto = armazenamento.getItem(chave);
      if (!bruto) return null;
      try {
        return JSON.parse(bruto);
      } catch {
        return null;
      }
    },
    async gravar(chave, valor) {
      armazenamento.setItem(chave, JSON.stringify(valor));
    },
    async remover(chave) {
      armazenamento.removeItem(chave);
    },
  };
}

export function criarPersistenciaMemoria(inicial = {}) {
  const mapa = new Map(Object.entries(inicial));
  return {
    tipo: 'memoria',
    async ler(chave) {
      const valor = mapa.get(chave);
      return valor === undefined ? null : JSON.parse(JSON.stringify(valor));
    },
    async gravar(chave, valor) {
      mapa.set(chave, JSON.parse(JSON.stringify(valor)));
    },
    async remover(chave) {
      mapa.delete(chave);
    },
    _mapa: mapa,
  };
}

/** Escolhe a melhor persistência disponível no contexto actual. */
export async function criarPersistenciaPredefinida() {
  if (typeof indexedDB !== 'undefined') {
    try {
      const persistencia = criarPersistenciaIndexedDb();
      const sonda = `af.sonda.${Date.now()}`;
      await persistencia.gravar(sonda, 1);
      await persistencia.remover(sonda);
      return persistencia;
    } catch (erro) {
      console.warn('[A&F] IndexedDB indisponível, a usar localStorage:', erro);
    }
  }
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem('af.sonda', '1');
      localStorage.removeItem('af.sonda');
      return criarPersistenciaLocalStorage();
    } catch (erro) {
      console.warn('[A&F] localStorage indisponível, a usar memória:', erro);
    }
  }
  return criarPersistenciaMemoria();
}
