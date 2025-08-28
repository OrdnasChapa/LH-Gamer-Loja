import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Produto } from 'src/app/models/Produto.model';
import { ProdutoService } from 'src/app/produto.service';

@Component({
  selector: 'app-cadastro-produto',
  templateUrl: './cadastro-produto.component.html',
  styleUrls: ['./cadastro-produto.component.css']
})
export class CadastroProdutoComponent {

  public produto: Produto = new Produto();

  constructor(private _produtoService: ProdutoService, private _router: Router) { }

  cadastrar(): void {

    this._produtoService.getProdutos().subscribe((produtos) => {
      
      const idsNumericos = produtos
        .map(p => Number((p as any).id))
        .filter(n => !Number.isNaN(n));

      const novoId = idsNumericos.length ? Math.max(...idsNumericos) + 1 : 1;

    
      const novoProduto = {
        id: novoId,
        produto: this.produto.produto,
        descricao: this.produto.descricao,
        foto: this.produto.foto,
        preco: this.produto.preco
      };

      
      this._produtoService.cadastrarProduto(novoProduto).subscribe(
        () => {
          alert('Cadastro efetuado com sucesso!');
          this.produto = new Produto();
          this._router.navigate(['restrito/lista']);
        },
        () => alert('Erro ao cadastrar')
      );
    });
  }
}
