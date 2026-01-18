#!/usr/bin/env python3
"""
Script para converter fonte grega bwgrkl para Unicode em todos os arquivos HTML do Metzger.
Processa 7.995 arquivos HTML extraídos do CHM CNTTSNTApparatus.
"""

import os
import sys
import re
from pathlib import Path

# Importar conversor existente
sys.path.append('/home/ubuntu/bibleworks_saas/scripts')
from bwgrkl_converter import convert_bwgrkl_to_unicode

def convert_html_file(input_path: str, output_path: str) -> bool:
    """
    Converte um arquivo HTML substituindo caracteres bwgrkl por Unicode.
    
    Args:
        input_path: Caminho do arquivo HTML original
        output_path: Caminho para salvar arquivo convertido
        
    Returns:
        True se conversão foi bem-sucedida, False caso contrário
    """
    try:
        # Ler arquivo original
        with open(input_path, 'r', encoding='windows-1252') as f:
            html_content = f.read()
        
        # Encontrar todos os textos dentro de tags com classe "gk" ou "gk2"
        # Padrão: <span class="gk">texto_bwgrkl</span>
        pattern = r'(<span class="gk[^"]*">)(.*?)(</span>)'
        
        def replace_greek(match):
            """Substitui texto grego dentro da tag"""
            opening_tag = match.group(1)
            greek_text = match.group(2)
            closing_tag = match.group(3)
            
            # Converter texto grego
            converted_text = convert_bwgrkl_to_unicode(greek_text)
            
            return opening_tag + converted_text + closing_tag
        
        # Aplicar conversão
        converted_html = re.sub(pattern, replace_greek, html_content, flags=re.DOTALL)
        
        # Atualizar charset para UTF-8
        converted_html = converted_html.replace(
            'charset=windows-1252',
            'charset=UTF-8'
        )
        
        # Criar diretório de saída se não existir
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        
        # Salvar arquivo convertido
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(converted_html)
        
        return True
        
    except Exception as e:
        print(f"ERRO ao converter {input_path}: {e}")
        return False


def main():
    """Função principal para converter todos os arquivos HTML"""
    
    # Diretórios
    input_dir = '/home/ubuntu/upload/metzger_extracted'
    output_dir = '/home/ubuntu/bibleworks_saas/client/public/aparatos/metzger'
    
    print("=" * 80)
    print("CONVERSÃO DE ARQUIVOS HTML DO METZGER")
    print("=" * 80)
    print(f"Entrada:  {input_dir}")
    print(f"Saída:    {output_dir}")
    print()
    
    # Encontrar todos os arquivos HTML
    html_files = []
    for root, dirs, files in os.walk(input_dir):
        for file in files:
            if file.endswith('.htm') or file.endswith('.html'):
                html_files.append(os.path.join(root, file))
    
    total_files = len(html_files)
    print(f"Total de arquivos encontrados: {total_files}")
    print()
    
    # Processar arquivos
    success_count = 0
    error_count = 0
    
    for i, input_path in enumerate(html_files, 1):
        # Calcular caminho relativo
        rel_path = os.path.relpath(input_path, input_dir)
        output_path = os.path.join(output_dir, rel_path)
        
        # Converter arquivo
        if convert_html_file(input_path, output_path):
            success_count += 1
        else:
            error_count += 1
        
        # Mostrar progresso a cada 500 arquivos
        if i % 500 == 0 or i == total_files:
            print(f"Progresso: {i}/{total_files} arquivos processados "
                  f"({success_count} OK, {error_count} erros)")
    
    print()
    print("=" * 80)
    print("CONVERSÃO CONCLUÍDA")
    print("=" * 80)
    print(f"✅ Sucesso:  {success_count} arquivos")
    print(f"❌ Erros:    {error_count} arquivos")
    print(f"📊 Taxa:     {success_count/total_files*100:.2f}%")
    print()
    
    # Validar amostra de arquivos convertidos
    print("=" * 80)
    print("VALIDAÇÃO DE AMOSTRA")
    print("=" * 80)
    
    sample_files = [
        'data2/Mat01.16.htm',  # Mateus 1:16
        'data2/Jhn01.01.htm',  # João 1:1
        'data2/Rom05.08.htm',  # Romanos 5:8
        'data2/Rev01.01.htm',  # Apocalipse 1:1
    ]
    
    for sample in sample_files:
        sample_path = os.path.join(output_dir, sample)
        if os.path.exists(sample_path):
            with open(sample_path, 'r', encoding='utf-8') as f:
                content = f.read()
                # Verificar se contém caracteres gregos Unicode
                if 'Ἰησοῦς' in content or 'Χριστός' in content or 'θεός' in content:
                    print(f"✅ {sample}: Unicode grego detectado")
                else:
                    # Mostrar amostra do conteúdo grego
                    greek_match = re.search(r'<span class="gk[^"]*">([^<]+)</span>', content)
                    if greek_match:
                        print(f"✅ {sample}: {greek_match.group(1)[:50]}...")
                    else:
                        print(f"⚠️  {sample}: Nenhum texto grego encontrado")
        else:
            print(f"❌ {sample}: Arquivo não encontrado")
    
    print()
    return success_count == total_files


if __name__ == '__main__':
    success = main()
    sys.exit(0 if success else 1)
