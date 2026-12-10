import io, sys, unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from coletar_tesouro import extrair

class TestTesouro(unittest.TestCase):
    def sample(self):
        return 'COD_MUN;Município;UF;Município - UF;Mês;2025;2026\n'+''.join(f'9779;Campo Verde;MT;Campo Verde - MT;{i};1.234,56;\n' for i in range(1,13))+'9779;Campo Verde;XX;Campo Verde - XX;1;12,00;\n'
    def test_seleciona_municipio_ano_e_valor(self):
        x=extrair(io.StringIO(self.sample()))
        self.assertEqual(len(x['registros']),12)
        self.assertEqual(x['registros'][0],{'ano':2025,'mes':1,'valor':'1234.56'})
    def test_valor_negativo_entre_parenteses(self):
        x=extrair(io.StringIO(self.sample().replace('1.234,56','(398,22)',1)))
        self.assertEqual(x['registros'][0]['valor'],'-398.22')
    def test_rejeita_mes_ausente(self):
        with self.assertRaises(ValueError): extrair(io.StringIO(self.sample().replace('9779;Campo Verde;MT;Campo Verde - MT;12;1.234,56;\n','')))
    def test_rejeita_valor_corrompido(self):
        with self.assertRaises(ValueError): extrair(io.StringIO(self.sample().replace('1.234,56','inválido',1)))
if __name__=='__main__': unittest.main()
