import io,json,sys,unittest
from unittest.mock import patch
sys.path.insert(0,'scripts')
import coletar_instrumentos_federais as c
class TestInstrumentos(unittest.TestCase):
    def response(self,data):
        class Resp(io.BytesIO):
            def __enter__(self): return self
            def __exit__(self,*args): self.close()
        return Resp(json.dumps(data).encode())
    @patch.object(c,'urlopen')
    def test_filtra_campos_e_preserva_vinculo(self,get):
        get.return_value=self.response({'total_items':1,'total_pages':1,'page_number':1,'data':[{'id_proposta':5,'nr_convenio':'123456','vl_desembolsado_conv':'20.00','email':'sigiloso'}]})
        row=c.consultar(5)[0]
        self.assertEqual(row['vl_desembolsado_conv'],'20.00')
        self.assertNotIn('email',row)
    @patch.object(c,'urlopen')
    def test_rejeita_vinculo_errado(self,get):
        get.return_value=self.response({'total_items':1,'total_pages':1,'page_number':1,'data':[{'id_proposta':6,'nr_convenio':'123456'}]})
        with self.assertRaises(ValueError): c.consultar(5)
    @patch.object(c,'urlopen')
    def test_rejeita_total_incompleto(self,get):
        get.return_value=self.response({'total_items':2,'total_pages':1,'page_number':1,'data':[{'id_proposta':5,'nr_convenio':'123456'}]})
        with self.assertRaises(ValueError): c.consultar(5)
if __name__=='__main__': unittest.main()
