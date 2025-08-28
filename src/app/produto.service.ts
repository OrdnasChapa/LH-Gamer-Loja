import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from './models/Produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private url = "http://localhost:3000/produtos";

  constructor(private _httpClient: HttpClient) { }

  getProdutos(): Observable<Produto[]> {
    return this._httpClient.get<Produto[]>(this.url);
  }

  getProduto(id: number): Observable<Produto> {
    return this._httpClient.get<Produto>(`${this.url}/${id}`);
  }

  cadastrarProduto(produto: any): Observable<Produto> {
    return this._httpClient.post<Produto>(this.url, produto);
  }

  atualizarProduto(id: number, produto: Produto): Observable<Produto> {
    return this._httpClient.put<Produto>(`${this.url}/${id}`, produto);
  }

  removerProduto(id: number): Observable<void> {
    return this._httpClient.delete<void>(`${this.url}/${id}`);
  }
}
