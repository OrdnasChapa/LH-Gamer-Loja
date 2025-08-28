import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Produto } from 'src/app/models/Produto.model';
import { ProdutoService } from 'src/app/produto.service';

@Component({
  selector: 'app-atualiza-produto',
  templateUrl: './atualiza-produto.component.html',
  styleUrls: ['./atualiza-produto.component.css']
})
export class AtualizaProdutoComponent implements OnInit {

  public produtoId: number = 0;
  public produto: Produto = new Produto();

  constructor(
    private _produtoService: ProdutoService, 
    private _router: Router,
    private _activatedRoute: ActivatedRoute
  ) {
    this._activatedRoute.params.subscribe(params => this.produtoId = Number(params['id']));
  }

  ngOnInit(): void {
    this._produtoService.getProduto(this.produtoId).subscribe(
      (res) => this.produto = res,
      (err) => console.error("Erro ao buscar produto", err)
    );
  }

  atualizar(): void {
    this._produtoService.atualizarProduto(this.produtoId, this.produto).subscribe(
      () => {
        alert("Produto atualizado com sucesso!");
        this._router.navigate(["restrito/lista"]);
      },
      () => alert("Erro ao atualizar produto")
    );
  }
}
