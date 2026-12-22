import { useState } from 'react'
import { Pencil } from 'lucide-react'
import { formatCurrency, hojeISO } from '@renderer/lib/utils'
import { mensagemErro } from '@renderer/lib/validacao'
import { Button } from './ui/button'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose
} from './ui/dialog'
import { InputMoeda } from './ui/input-moeda'
import { MensagemErro } from './ui/mensagem-erro'

interface SaldoInicialProps {
  data: string
  valor: number | null
  onSalvar: (valor: number) => void
}

export function SaldoInicial({ data, valor, onSalvar }: SaldoInicialProps): React.JSX.Element {
  const [edicao, setEdicao] = useState<number | null>(null)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  async function salvar(event: React.FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    if (salvando || edicao === null || edicao === valor) return
    if (data !== hojeISO()) {
      setErro('O dia mudou. Reabra o PDV para conferir o saldo de hoje.')
      return
    }
    setSalvando(true)
    setErro('')
    try {
      await window.api.dia.setSaldo(data, edicao)
      onSalvar(edicao)
      setEdicao(null)
    } catch (error) {
      setErro(mensagemErro(error, 'Não foi possível salvar o saldo inicial. Tente novamente.'))
    } finally {
      setSalvando(false)
    }
  }

  return (
    <Dialog
      open={edicao !== null}
      onOpenChange={(aberto) => {
        if (salvando) return
        setErro('')
        setEdicao(aberto ? valor : null)
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          disabled={valor === null}
          aria-label={
            valor === null
              ? 'Carregando saldo inicial'
              : `Editar saldo inicial de ${formatCurrency(valor)}`
          }
          className="w-40 shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center hover:border-violet-400 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet-600"
        >
          <span className="mb-1 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
            Saldo inicial <Pencil aria-hidden="true" className="size-4 text-violet-600" />
          </span>
          <span className="text-xl font-bold text-slate-700">
            {valor === null ? '…' : formatCurrency(valor)}
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-sm rounded-2xl" closeDisabled={salvando}>
        <DialogTitle>Editar saldo inicial</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-slate-600">
          Informe quanto havia no caixa antes da primeira venda de hoje.
        </DialogDescription>
        <form onSubmit={salvar} className="mt-5 space-y-4">
          <InputMoeda
            aria-label="Saldo inicial em reais"
            value={edicao ?? 0}
            onChange={setEdicao}
            disabled={salvando}
            className="text-lg font-semibold"
          />
          <MensagemErro mensagem={erro} />
          <div className="flex justify-end gap-2">
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={salvando}>
                Cancelar
              </Button>
            </DialogClose>
            <Button type="submit" disabled={salvando || edicao === valor}>
              {salvando ? 'Salvando…' : 'Salvar saldo'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
