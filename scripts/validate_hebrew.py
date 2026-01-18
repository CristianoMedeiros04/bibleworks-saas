#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""Validação manual de conversão hebraica"""

# Gênesis 22:1 original (transliteração)
original = "W:_HYH )AXAR HA_D.FBFR HA_)L.EH W:_HA_):ELOHIYM NSH )T_)AB:RFHFM W:_)MR )EL )AB:RFHFM W:_)MR HIN.H"

# Gênesis 22:1 convertido (do banco)
converted = "וְהיה אַחַר הַדָּבָר הַאֵלֶּה וְהַאְֶלֹהִימ נסה אֵתאַבְרָהָמ וְאמר אֶל אַבְרָהָמ וְאמר הִנֵּה"

# Gênesis 22:1 esperado (texto massorético padrão)
expected = "וַיְהִי אַחַר הַדְּבָרִים הָאֵלֶּה וְהָאֱלֹהִים נִסָּה אֶת־אַבְרָהָם וַיֹּאמֶר אֵלָיו אַבְרָהָם וַיֹּאמֶר הִנֵּנִי"

print("=" * 80)
print("VALIDAÇÃO GÊNESIS 22:1")
print("=" * 80)
print(f"\n📝 Original (transliteração):\n{original}\n")
print(f"✅ Convertido (banco de dados):\n{converted}\n")
print(f"🎯 Esperado (texto massorético):\n{expected}\n")

# Comparação palavra por palavra
conv_words = converted.split()
exp_words = expected.split()

print("=" * 80)
print("COMPARAÇÃO PALAVRA POR PALAVRA")
print("=" * 80)
for i, (c, e) in enumerate(zip(conv_words, exp_words), 1):
    match = "✅" if c == e else "❌"
    print(f"{i:2d}. {match} Convertido: {c:20s} | Esperado: {e}")

print("\n" + "=" * 80)
print("ANÁLISE")
print("=" * 80)
print("""
**PROBLEMAS IDENTIFICADOS:**

1. ❌ וְהיה (convertido) vs וַיְהִי (esperado)
   - Falta dagesh no ו (vav)
   - Vogais incorretas (e vs a+i)
   
2. ❌ הַדָּבָר (convertido) vs הַדְּבָרִים (esperado)
   - Singular vs plural
   - Falta sufixo ים-
   
3. ❌ הַאֵלֶּה (convertido) vs הָאֵלֶּה (esperado)
   - Artigo definido incorreto (ha vs hā)

**CONCLUSÃO:**
A conversão está PARCIALMENTE correta, mas há problemas com:
- Dagesh (pontos internos nas letras)
- Vogais (sinais de vocalização)
- Algumas formas gramaticais

Isso pode ser devido a:
1. Tabela de conversão incompleta
2. Arquivo fonte com variações textuais
3. Perda de informação na transliteração original
""")
