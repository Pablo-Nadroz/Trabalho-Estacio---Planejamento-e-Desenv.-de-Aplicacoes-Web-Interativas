const swap = (vetor, pos1, pos2) => {
    let temp = vetor[pos1];
    vetor[pos1] = vetor[pos2];
    vetor[pos2] = temp;
};

const shuffle = (vetor, trocas) => {
    for (let i = 0; i < trocas; i++) {
        let p1 = Math.floor(Math.random() * vetor.length);
        let p2 = Math.floor(Math.random() * vetor.length);
        swap(vetor, p1, p2);
    }
};

const bubble_sort = (vetor) => {
    let n = vetor.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (vetor[j] > vetor[j + 1]) {
                swap(vetor, j, j + 1);
            }
        }
    }
    return vetor;
};

const selection_sort = (vetor) => {
    let n = vetor.length;
    for (let i = 0; i < n - 1; i++) {
        let min_idx = i;
        for (let j = i + 1; j < n; j++) {
            if (vetor[j] < vetor[min_idx]) {
                min_idx = j;
            }
        }
        swap(vetor, min_idx, i);
    }
    return vetor;
};

const particionamento = (vetor, inicio, fim, pivot) => {
    let i = inicio - 1;
    for (let j = inicio; j <= fim - 1; j++) {
        if (vetor[j] < pivot) {
            i++;
            swap(vetor, i, j);
        }
    }
    swap(vetor, i + 1, fim);
    return i + 1;
};

const quick_sort = (vetor, inicio, fim) => {
    if (inicio < fim) {
        let pi = particionamento(vetor, inicio, fim, vetor[fim]);
        quick_sort(vetor, inicio, pi - 1);
        quick_sort(vetor, pi + 1, fim);
    }
    return vetor;
};
