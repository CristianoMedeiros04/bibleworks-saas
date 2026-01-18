#!/usr/bin/env python3
"""
Script para gerar imagens placeholder para o Tour 360º da Arca de Noé.
Gera 72 frames para cada camada (exterior e corte longitudinal).
"""

import os
import math
from PIL import Image, ImageDraw, ImageFont

# Configurações
FRAME_COUNT = 72
WIDTH = 1280
HEIGHT = 720
OUTPUT_BASE = "/home/ubuntu/bibleworks_saas/client/public/assets/tours/noahs_ark/sprites"

# Cores
BG_COLOR = (30, 41, 59)  # slate-800
ARK_COLOR_EXTERIOR = (139, 90, 43)  # Marrom madeira
ARK_COLOR_DARK = (101, 67, 33)  # Marrom escuro
ARK_COLOR_LIGHT = (180, 130, 70)  # Marrom claro
WATER_COLOR = (59, 130, 246)  # Azul água
SKY_COLOR = (71, 85, 105)  # slate-600
TEXT_COLOR = (148, 163, 184)  # slate-400
DECK_COLOR = (120, 80, 40)  # Cor dos decks internos

def draw_ark_exterior(draw, frame_index, width, height):
    """Desenha a Arca de Noé vista de fora com rotação simulada"""
    angle = (frame_index / FRAME_COUNT) * 360
    
    # Calcular perspectiva baseada no ângulo
    # 0° = vista lateral, 90° = vista frontal, 180° = vista lateral oposta, 270° = vista traseira
    perspective = math.cos(math.radians(angle))
    front_view = abs(math.sin(math.radians(angle)))
    
    # Centro da imagem
    cx, cy = width // 2, height // 2 + 50
    
    # Dimensões base da arca
    ark_length = 500
    ark_height = 150
    ark_width = 80
    
    # Ajustar comprimento baseado na perspectiva (mais curto quando visto de frente)
    visible_length = int(ark_length * abs(perspective) + ark_width * front_view)
    visible_width = int(ark_width * abs(perspective) + ark_length * front_view * 0.3)
    
    # Desenhar água
    draw.rectangle([0, cy + ark_height//2, width, height], fill=WATER_COLOR)
    
    # Desenhar céu com gradiente simples
    for y in range(0, cy + ark_height//2):
        ratio = y / (cy + ark_height//2)
        r = int(SKY_COLOR[0] + (BG_COLOR[0] - SKY_COLOR[0]) * ratio)
        g = int(SKY_COLOR[1] + (BG_COLOR[1] - SKY_COLOR[1]) * ratio)
        b = int(SKY_COLOR[2] + (BG_COLOR[2] - SKY_COLOR[2]) * ratio)
        draw.line([(0, y), (width, y)], fill=(r, g, b))
    
    # Corpo principal da arca (casco)
    hull_points = [
        (cx - visible_length//2, cy),  # Esquerda meio
        (cx - visible_length//2 + 30, cy + ark_height//2),  # Esquerda baixo
        (cx + visible_length//2 - 30, cy + ark_height//2),  # Direita baixo
        (cx + visible_length//2, cy),  # Direita meio
        (cx + visible_length//2 - 20, cy - ark_height//3),  # Direita topo
        (cx - visible_length//2 + 20, cy - ark_height//3),  # Esquerda topo
    ]
    draw.polygon(hull_points, fill=ARK_COLOR_EXTERIOR, outline=ARK_COLOR_DARK)
    
    # Telhado/cobertura
    roof_points = [
        (cx - visible_length//2 + 40, cy - ark_height//3),
        (cx + visible_length//2 - 40, cy - ark_height//3),
        (cx + visible_length//2 - 60, cy - ark_height//3 - 40),
        (cx - visible_length//2 + 60, cy - ark_height//3 - 40),
    ]
    draw.polygon(roof_points, fill=ARK_COLOR_DARK, outline=ARK_COLOR_DARK)
    
    # Janela (tsohar) no topo
    window_y = cy - ark_height//3 - 30
    draw.rectangle([cx - visible_length//4, window_y, cx + visible_length//4, window_y + 15], 
                   fill=(200, 180, 100), outline=ARK_COLOR_DARK)
    
    # Porta (visível apenas em certos ângulos)
    if 30 < angle < 150 or 210 < angle < 330:
        door_x = cx + int(visible_length * 0.2 * (1 if angle < 180 else -1))
        draw.rectangle([door_x - 15, cy - 30, door_x + 15, cy + ark_height//4], 
                       fill=ARK_COLOR_DARK, outline=(50, 30, 10))
    
    # Linhas horizontais para simular tábuas
    for i in range(5):
        y = cy - ark_height//3 + i * 25
        draw.line([(cx - visible_length//2 + 25, y), (cx + visible_length//2 - 25, y)], 
                  fill=ARK_COLOR_DARK, width=1)
    
    # Reflexo na água
    reflection_alpha = 0.3
    reflect_y = cy + ark_height//2 + 20
    draw.polygon([
        (cx - visible_length//3, reflect_y),
        (cx + visible_length//3, reflect_y),
        (cx + visible_length//4, reflect_y + 40),
        (cx - visible_length//4, reflect_y + 40),
    ], fill=(100, 70, 40))

def draw_ark_cut_longitudinal(draw, frame_index, width, height):
    """Desenha o corte longitudinal da Arca mostrando os 3 andares"""
    angle = (frame_index / FRAME_COUNT) * 360
    perspective = math.cos(math.radians(angle))
    
    cx, cy = width // 2, height // 2 + 30
    
    # Dimensões
    ark_length = 550
    ark_height = 200
    deck_height = ark_height // 3
    
    # Ajustar para perspectiva
    visible_length = int(ark_length * abs(perspective) + 100 * (1 - abs(perspective)))
    
    # Fundo
    draw.rectangle([0, 0, width, height], fill=BG_COLOR)
    
    # Contorno externo da arca (corte)
    outline_points = [
        (cx - visible_length//2, cy + ark_height//2),  # Esquerda baixo
        (cx - visible_length//2 + 20, cy - ark_height//2),  # Esquerda topo
        (cx + visible_length//2 - 20, cy - ark_height//2),  # Direita topo
        (cx + visible_length//2, cy + ark_height//2),  # Direita baixo
    ]
    draw.polygon(outline_points, fill=ARK_COLOR_LIGHT, outline=ARK_COLOR_DARK)
    
    # Área interna (mais clara)
    inner_margin = 15
    inner_points = [
        (cx - visible_length//2 + inner_margin, cy + ark_height//2 - inner_margin),
        (cx - visible_length//2 + inner_margin + 15, cy - ark_height//2 + inner_margin),
        (cx + visible_length//2 - inner_margin - 15, cy - ark_height//2 + inner_margin),
        (cx + visible_length//2 - inner_margin, cy + ark_height//2 - inner_margin),
    ]
    draw.polygon(inner_points, fill=(240, 230, 210), outline=ARK_COLOR_EXTERIOR)
    
    # Desenhar os 3 andares
    deck_labels = ["Andar Inferior", "Andar do Meio", "Andar Superior"]
    deck_colors = [(180, 160, 140), (200, 180, 160), (220, 200, 180)]
    
    for i in range(3):
        deck_top = cy + ark_height//2 - inner_margin - (i + 1) * deck_height + 10
        deck_bottom = cy + ark_height//2 - inner_margin - i * deck_height
        
        # Piso do deck
        left_x = cx - visible_length//2 + inner_margin + 5 + i * 5
        right_x = cx + visible_length//2 - inner_margin - 5 - i * 5
        
        if i > 0:  # Não desenhar piso no andar inferior
            draw.line([(left_x, deck_bottom), (right_x, deck_bottom)], 
                      fill=DECK_COLOR, width=3)
        
        # Compartimentos (divisórias verticais)
        num_compartments = 6 - i  # Menos compartimentos nos andares superiores
        comp_width = (right_x - left_x) // num_compartments
        for j in range(1, num_compartments):
            comp_x = left_x + j * comp_width
            draw.line([(comp_x, deck_top + 5), (comp_x, deck_bottom - 2)], 
                      fill=ARK_COLOR_EXTERIOR, width=1)
    
    # Telhado
    roof_y = cy - ark_height//2 + inner_margin - 10
    draw.polygon([
        (cx - visible_length//2 + 30, roof_y),
        (cx, roof_y - 25),
        (cx + visible_length//2 - 30, roof_y),
    ], fill=ARK_COLOR_DARK, outline=ARK_COLOR_DARK)
    
    # Janela no topo
    draw.rectangle([cx - 30, roof_y - 20, cx + 30, roof_y - 5], 
                   fill=(255, 250, 200), outline=ARK_COLOR_DARK)
    
    # Quilha (base)
    keel_y = cy + ark_height//2
    draw.polygon([
        (cx - visible_length//2 + 10, keel_y),
        (cx, keel_y + 20),
        (cx + visible_length//2 - 10, keel_y),
    ], fill=ARK_COLOR_DARK)

def add_frame_info(draw, frame_index, layer_name, width, height):
    """Adiciona informações do frame na imagem"""
    angle = int((frame_index / FRAME_COUNT) * 360)
    
    # Texto no canto superior esquerdo
    text = f"Arca de Noé - {layer_name}"
    draw.text((20, 20), text, fill=TEXT_COLOR)
    
    # Ângulo no canto superior direito
    angle_text = f"{angle}°"
    draw.text((width - 60, 20), angle_text, fill=TEXT_COLOR)
    
    # Frame no canto inferior esquerdo
    frame_text = f"Frame {frame_index:03d}/{FRAME_COUNT}"
    draw.text((20, height - 30), frame_text, fill=TEXT_COLOR)
    
    # Instrução
    instruction = "Arraste para girar"
    draw.text((width // 2 - 60, height - 30), instruction, fill=TEXT_COLOR)

def generate_frames():
    """Gera todos os frames para ambas as camadas"""
    
    # Criar diretórios se não existirem
    exterior_dir = os.path.join(OUTPUT_BASE, "exterior")
    cut_dir = os.path.join(OUTPUT_BASE, "cut_longitudinal")
    os.makedirs(exterior_dir, exist_ok=True)
    os.makedirs(cut_dir, exist_ok=True)
    
    print(f"Gerando {FRAME_COUNT} frames para cada camada...")
    
    for i in range(FRAME_COUNT):
        # Frame exterior
        img_ext = Image.new('RGB', (WIDTH, HEIGHT), BG_COLOR)
        draw_ext = ImageDraw.Draw(img_ext)
        draw_ark_exterior(draw_ext, i, WIDTH, HEIGHT)
        add_frame_info(draw_ext, i, "Exterior", WIDTH, HEIGHT)
        img_ext.save(os.path.join(exterior_dir, f"frame_{i:03d}.png"))
        
        # Frame corte longitudinal
        img_cut = Image.new('RGB', (WIDTH, HEIGHT), BG_COLOR)
        draw_cut = ImageDraw.Draw(img_cut)
        draw_ark_cut_longitudinal(draw_cut, i, WIDTH, HEIGHT)
        add_frame_info(draw_cut, i, "Corte Longitudinal", WIDTH, HEIGHT)
        img_cut.save(os.path.join(cut_dir, f"frame_{i:03d}.png"))
        
        if (i + 1) % 10 == 0:
            print(f"  Gerados {i + 1}/{FRAME_COUNT} frames...")
    
    # Gerar thumbnail (usar primeiro frame do exterior)
    thumb_dir = os.path.join(OUTPUT_BASE, "..", "thumb")
    os.makedirs(thumb_dir, exist_ok=True)
    
    # Copiar e redimensionar o primeiro frame como thumbnail
    first_frame = Image.open(os.path.join(exterior_dir, "frame_000.png"))
    thumb = first_frame.resize((400, 225), Image.Resampling.LANCZOS)
    thumb.save(os.path.join(thumb_dir, "thumb.png"))
    
    print(f"\nConcluído! Gerados {FRAME_COUNT * 2} frames + thumbnail")
    print(f"Exterior: {exterior_dir}")
    print(f"Corte: {cut_dir}")
    print(f"Thumbnail: {thumb_dir}")

if __name__ == "__main__":
    generate_frames()
