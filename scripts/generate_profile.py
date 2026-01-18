#!/usr/bin/env python3
"""
Script para gerar perfis topográficos da Palestina usando dados de elevação reais.
Usa a API Open-Meteo Elevation para obter dados DEM/SRTM.

Seções:
1. Leste-Oeste: Jope (costa) → Jerusalém → Jericó → Monte Nebo
2. Norte-Sul: Berseba → Hebrom → Jerusalém → Nablus → Nazaré → Mar da Galileia → Dan → Monte Hermom
"""

import json
import math
import requests
import time
from typing import List, Dict, Tuple, Any

# Coordenadas dos endpoints das seções (lat, lon)
# Seção Leste-Oeste: Do Mar Mediterrâneo (Jope) até Monte Nebo (Jordânia)
SECTION_EW = {
    "start": {"name": "Jope (Tel Aviv)", "lat": 32.0522, "lon": 34.7518},
    "end": {"name": "Monte Nebo", "lat": 31.7673, "lon": 35.7253}
}

# Seção Norte-Sul: De Berseba até Monte Hermom
SECTION_NS = {
    "start": {"name": "Berseba", "lat": 31.2518, "lon": 34.7913},
    "end": {"name": "Monte Hermom", "lat": 33.4167, "lon": 35.8572}
}

# Features (cidades, montes, rios, mares) com coordenadas reais
FEATURES_EW = [
    {
        "id": "jope",
        "type": "city",
        "name": "Jope (Jafa)",
        "lat": 32.0522,
        "lon": 34.7518,
        "info": {
            "summary": "Antiga cidade portuária no Mar Mediterrâneo, uma das mais antigas do mundo. Local onde Jonas embarcou fugindo de Deus e onde Pedro teve a visão do lençol com animais.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Jonas", "chapter": 1, "verses": "3"},
            {"book": "Atos", "chapter": 9, "verses": "36-43"},
            {"book": "Atos", "chapter": 10, "verses": "5-23"},
            {"book": "2 Crônicas", "chapter": 2, "verses": "16"},
            {"book": "Esdras", "chapter": 3, "verses": "7"}
        ]
    },
    {
        "id": "lida",
        "type": "city",
        "name": "Lida (Lod)",
        "lat": 31.9514,
        "lon": 34.8883,
        "info": {
            "summary": "Cidade na planície costeira de Sarom. Pedro curou Eneias, paralítico há 8 anos, nesta cidade.",
            "sources": ["Enciclopédia Bíblica"]
        },
        "references": [
            {"book": "Atos", "chapter": 9, "verses": "32-35"},
            {"book": "1 Crônicas", "chapter": 8, "verses": "12"},
            {"book": "Esdras", "chapter": 2, "verses": "33"},
            {"book": "Neemias", "chapter": 7, "verses": "37"}
        ]
    },
    {
        "id": "emaús",
        "type": "city",
        "name": "Emaús",
        "lat": 31.8389,
        "lon": 34.9889,
        "info": {
            "summary": "Aldeia a cerca de 11 km de Jerusalém. Local onde Jesus apareceu a dois discípulos após a ressurreição.",
            "sources": ["Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Lucas", "chapter": 24, "verses": "13-35"}
        ]
    },
    {
        "id": "jerusalem",
        "type": "city",
        "name": "Jerusalém",
        "lat": 31.7683,
        "lon": 35.2137,
        "info": {
            "summary": "Cidade santa para judeus, cristãos e muçulmanos. Capital do reino de Davi e Salomão, local do Templo, da crucificação e ressurreição de Jesus.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford", "Dicionário Bíblico Holman"]
        },
        "references": [
            {"book": "2 Samuel", "chapter": 5, "verses": "6-10"},
            {"book": "1 Reis", "chapter": 6, "verses": "1-38"},
            {"book": "Salmos", "chapter": 122, "verses": "1-9"},
            {"book": "Isaías", "chapter": 2, "verses": "1-4"},
            {"book": "Mateus", "chapter": 21, "verses": "1-11"},
            {"book": "Lucas", "chapter": 19, "verses": "41-44"},
            {"book": "João", "chapter": 19, "verses": "17-30"},
            {"book": "Atos", "chapter": 2, "verses": "1-47"},
            {"book": "Apocalipse", "chapter": 21, "verses": "1-27"}
        ]
    },
    {
        "id": "betania",
        "type": "city",
        "name": "Betânia",
        "lat": 31.7706,
        "lon": 35.2564,
        "info": {
            "summary": "Aldeia no Monte das Oliveiras, lar de Marta, Maria e Lázaro. Jesus ressuscitou Lázaro aqui e ascendeu ao céu nas proximidades.",
            "sources": ["Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "João", "chapter": 11, "verses": "1-44"},
            {"book": "João", "chapter": 12, "verses": "1-8"},
            {"book": "Lucas", "chapter": 24, "verses": "50-51"},
            {"book": "Marcos", "chapter": 11, "verses": "1-11"}
        ]
    },
    {
        "id": "jerico",
        "type": "city",
        "name": "Jericó",
        "lat": 31.8711,
        "lon": 35.4442,
        "info": {
            "summary": "Uma das cidades mais antigas do mundo, situada no Vale do Jordão. Conquistada por Josué, local do encontro de Jesus com Zaqueu.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Josué", "chapter": 6, "verses": "1-27"},
            {"book": "2 Reis", "chapter": 2, "verses": "4-22"},
            {"book": "Lucas", "chapter": 19, "verses": "1-10"},
            {"book": "Lucas", "chapter": 10, "verses": "30-37"},
            {"book": "Marcos", "chapter": 10, "verses": "46-52"}
        ]
    },
    {
        "id": "mar_morto",
        "type": "sea",
        "name": "Mar Morto",
        "lat": 31.5000,
        "lon": 35.4733,
        "info": {
            "summary": "O ponto mais baixo da Terra (-430m). Também chamado Mar Salgado ou Mar de Arabá. Região onde ficavam Sodoma e Gomorra.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Gênesis", "chapter": 14, "verses": "3"},
            {"book": "Gênesis", "chapter": 19, "verses": "24-28"},
            {"book": "Números", "chapter": 34, "verses": "3"},
            {"book": "Deuteronômio", "chapter": 3, "verses": "17"},
            {"book": "Josué", "chapter": 3, "verses": "16"},
            {"book": "Ezequiel", "chapter": 47, "verses": "8-10"}
        ]
    },
    {
        "id": "monte_nebo",
        "type": "mountain",
        "name": "Monte Nebo",
        "lat": 31.7673,
        "lon": 35.7253,
        "info": {
            "summary": "Montanha na Jordânia de onde Moisés viu a Terra Prometida antes de morrer. Altitude de cerca de 817m.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Deuteronômio", "chapter": 32, "verses": "48-52"},
            {"book": "Deuteronômio", "chapter": 34, "verses": "1-8"}
        ]
    }
]

FEATURES_NS = [
    {
        "id": "berseba",
        "type": "city",
        "name": "Berseba",
        "lat": 31.2518,
        "lon": 34.7913,
        "info": {
            "summary": "Cidade no Neguebe, marca o limite sul de Israel ('de Dã a Berseba'). Local onde Abraão fez aliança com Abimeleque.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Gênesis", "chapter": 21, "verses": "22-34"},
            {"book": "Gênesis", "chapter": 26, "verses": "23-33"},
            {"book": "Gênesis", "chapter": 46, "verses": "1-5"},
            {"book": "1 Samuel", "chapter": 3, "verses": "20"},
            {"book": "1 Reis", "chapter": 19, "verses": "3"},
            {"book": "Amós", "chapter": 5, "verses": "5"}
        ]
    },
    {
        "id": "hebrom",
        "type": "city",
        "name": "Hebrom",
        "lat": 31.5326,
        "lon": 35.0998,
        "info": {
            "summary": "Uma das cidades mais antigas do mundo, onde Abraão comprou a caverna de Macpela. Capital de Davi por 7 anos.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Gênesis", "chapter": 13, "verses": "18"},
            {"book": "Gênesis", "chapter": 23, "verses": "1-20"},
            {"book": "Números", "chapter": 13, "verses": "22"},
            {"book": "2 Samuel", "chapter": 2, "verses": "1-4"},
            {"book": "2 Samuel", "chapter": 5, "verses": "1-5"}
        ]
    },
    {
        "id": "belem",
        "type": "city",
        "name": "Belém",
        "lat": 31.7049,
        "lon": 35.2078,
        "info": {
            "summary": "Cidade de Davi e local do nascimento de Jesus. Também chamada Efrata.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Rute", "chapter": 1, "verses": "1-22"},
            {"book": "1 Samuel", "chapter": 16, "verses": "1-13"},
            {"book": "Miquéias", "chapter": 5, "verses": "2"},
            {"book": "Mateus", "chapter": 2, "verses": "1-12"},
            {"book": "Lucas", "chapter": 2, "verses": "1-20"}
        ]
    },
    {
        "id": "jerusalem_ns",
        "type": "city",
        "name": "Jerusalém",
        "lat": 31.7683,
        "lon": 35.2137,
        "info": {
            "summary": "Cidade santa, capital do reino de Davi e local do Templo.",
            "sources": ["Enciclopédia Bíblica"]
        },
        "references": [
            {"book": "2 Samuel", "chapter": 5, "verses": "6-10"},
            {"book": "1 Reis", "chapter": 6, "verses": "1-38"},
            {"book": "Salmos", "chapter": 122, "verses": "1-9"}
        ]
    },
    {
        "id": "siquem",
        "type": "city",
        "name": "Siquém (Nablus)",
        "lat": 32.2167,
        "lon": 35.2667,
        "info": {
            "summary": "Cidade entre os montes Ebal e Gerizim. Local onde Abraão construiu altar e onde os ossos de José foram enterrados.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Gênesis", "chapter": 12, "verses": "6-7"},
            {"book": "Gênesis", "chapter": 33, "verses": "18-20"},
            {"book": "Josué", "chapter": 24, "verses": "1-32"},
            {"book": "1 Reis", "chapter": 12, "verses": "1-25"},
            {"book": "João", "chapter": 4, "verses": "5-42"}
        ]
    },
    {
        "id": "monte_gerizim",
        "type": "mountain",
        "name": "Monte Gerizim",
        "lat": 32.1992,
        "lon": 35.2731,
        "info": {
            "summary": "Monte das bênçãos, oposto ao Monte Ebal. Local sagrado dos samaritanos.",
            "sources": ["Enciclopédia Bíblica"]
        },
        "references": [
            {"book": "Deuteronômio", "chapter": 11, "verses": "29"},
            {"book": "Deuteronômio", "chapter": 27, "verses": "12"},
            {"book": "Josué", "chapter": 8, "verses": "33"},
            {"book": "João", "chapter": 4, "verses": "20-21"}
        ]
    },
    {
        "id": "nazare",
        "type": "city",
        "name": "Nazaré",
        "lat": 32.6996,
        "lon": 35.3035,
        "info": {
            "summary": "Cidade da Galileia onde Jesus cresceu. Local da anunciação a Maria.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Lucas", "chapter": 1, "verses": "26-38"},
            {"book": "Lucas", "chapter": 2, "verses": "39-40"},
            {"book": "Lucas", "chapter": 4, "verses": "16-30"},
            {"book": "Mateus", "chapter": 2, "verses": "23"},
            {"book": "João", "chapter": 1, "verses": "45-46"}
        ]
    },
    {
        "id": "monte_tabor",
        "type": "mountain",
        "name": "Monte Tabor",
        "lat": 32.6869,
        "lon": 35.3908,
        "info": {
            "summary": "Monte isolado na Galileia, tradicionalmente identificado como local da Transfiguração de Jesus.",
            "sources": ["Enciclopédia Bíblica"]
        },
        "references": [
            {"book": "Juízes", "chapter": 4, "verses": "6-14"},
            {"book": "Salmos", "chapter": 89, "verses": "12"},
            {"book": "Mateus", "chapter": 17, "verses": "1-9"},
            {"book": "Marcos", "chapter": 9, "verses": "2-8"}
        ]
    },
    {
        "id": "mar_galileia",
        "type": "lake",
        "name": "Mar da Galileia",
        "lat": 32.8300,
        "lon": 35.5833,
        "info": {
            "summary": "Também chamado Lago de Genesaré ou Mar de Tiberíades. Centro do ministério de Jesus na Galileia.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Mateus", "chapter": 4, "verses": "18-22"},
            {"book": "Mateus", "chapter": 8, "verses": "23-27"},
            {"book": "Mateus", "chapter": 14, "verses": "22-33"},
            {"book": "Lucas", "chapter": 5, "verses": "1-11"},
            {"book": "João", "chapter": 6, "verses": "1-21"},
            {"book": "João", "chapter": 21, "verses": "1-14"}
        ]
    },
    {
        "id": "cafarnaum",
        "type": "city",
        "name": "Cafarnaum",
        "lat": 32.8803,
        "lon": 35.5750,
        "info": {
            "summary": "Cidade na margem norte do Mar da Galileia. Base do ministério de Jesus, chamada 'sua cidade'.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Mateus", "chapter": 4, "verses": "13"},
            {"book": "Mateus", "chapter": 8, "verses": "5-13"},
            {"book": "Mateus", "chapter": 9, "verses": "1"},
            {"book": "Marcos", "chapter": 1, "verses": "21-34"},
            {"book": "João", "chapter": 6, "verses": "59"}
        ]
    },
    {
        "id": "rio_jordao",
        "type": "river",
        "name": "Rio Jordão",
        "lat": 32.9000,
        "lon": 35.6200,
        "info": {
            "summary": "Principal rio de Israel, flui do Monte Hermom até o Mar Morto. Local do batismo de Jesus.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Josué", "chapter": 3, "verses": "1-17"},
            {"book": "2 Reis", "chapter": 2, "verses": "6-14"},
            {"book": "2 Reis", "chapter": 5, "verses": "10-14"},
            {"book": "Mateus", "chapter": 3, "verses": "13-17"},
            {"book": "Marcos", "chapter": 1, "verses": "9-11"}
        ]
    },
    {
        "id": "dan",
        "type": "city",
        "name": "Dã",
        "lat": 33.2489,
        "lon": 35.6519,
        "info": {
            "summary": "Cidade no extremo norte de Israel ('de Dã a Berseba'). Fonte do Rio Jordão.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Gênesis", "chapter": 14, "verses": "14"},
            {"book": "Juízes", "chapter": 18, "verses": "27-31"},
            {"book": "1 Reis", "chapter": 12, "verses": "28-30"},
            {"book": "2 Reis", "chapter": 10, "verses": "29"}
        ]
    },
    {
        "id": "cesarea_filipe",
        "type": "city",
        "name": "Cesareia de Filipe",
        "lat": 33.2483,
        "lon": 35.6939,
        "info": {
            "summary": "Cidade aos pés do Monte Hermom. Local onde Pedro confessou Jesus como o Cristo.",
            "sources": ["Enciclopédia Bíblica"]
        },
        "references": [
            {"book": "Mateus", "chapter": 16, "verses": "13-20"},
            {"book": "Marcos", "chapter": 8, "verses": "27-30"}
        ]
    },
    {
        "id": "monte_hermom",
        "type": "mountain",
        "name": "Monte Hermom",
        "lat": 33.4167,
        "lon": 35.8572,
        "info": {
            "summary": "Montanha mais alta da região (2.814m). Fonte do Rio Jordão. Possível local da Transfiguração.",
            "sources": ["Enciclopédia Bíblica", "Atlas Bíblico Oxford"]
        },
        "references": [
            {"book": "Deuteronômio", "chapter": 3, "verses": "8-9"},
            {"book": "Salmos", "chapter": 133, "verses": "3"},
            {"book": "Cânticos", "chapter": 4, "verses": "8"}
        ]
    }
]


def haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calcula a distância em km entre dois pontos usando a fórmula de Haversine."""
    R = 6371  # Raio da Terra em km
    
    lat1_rad = math.radians(lat1)
    lat2_rad = math.radians(lat2)
    delta_lat = math.radians(lat2 - lat1)
    delta_lon = math.radians(lon2 - lon1)
    
    a = math.sin(delta_lat/2)**2 + math.cos(lat1_rad) * math.cos(lat2_rad) * math.sin(delta_lon/2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    
    return R * c


def interpolate_point(start: Dict, end: Dict, fraction: float) -> Tuple[float, float]:
    """Interpola um ponto entre start e end baseado na fração (0-1)."""
    lat = start["lat"] + (end["lat"] - start["lat"]) * fraction
    lon = start["lon"] + (end["lon"] - start["lon"]) * fraction
    return lat, lon


def get_elevations_batch(coordinates: List[Tuple[float, float]]) -> List[float]:
    """Obtém elevações para uma lista de coordenadas usando Open-Meteo API."""
    # Open-Meteo aceita até 100 coordenadas por requisição
    elevations = []
    batch_size = 100
    
    for i in range(0, len(coordinates), batch_size):
        batch = coordinates[i:i+batch_size]
        lats = ",".join([str(c[0]) for c in batch])
        lons = ",".join([str(c[1]) for c in batch])
        
        url = f"https://api.open-meteo.com/v1/elevation?latitude={lats}&longitude={lons}"
        
        try:
            response = requests.get(url, timeout=30)
            response.raise_for_status()
            data = response.json()
            
            if "elevation" in data:
                elevations.extend(data["elevation"])
            else:
                # Fallback: usar valores estimados
                elevations.extend([0] * len(batch))
                
        except Exception as e:
            print(f"Erro ao obter elevações: {e}")
            elevations.extend([0] * len(batch))
        
        # Pequena pausa para não sobrecarregar a API
        if i + batch_size < len(coordinates):
            time.sleep(0.5)
    
    return elevations


def generate_profile_samples(start: Dict, end: Dict, num_samples: int = 1000) -> List[Dict]:
    """Gera amostras de perfil topográfico entre dois pontos."""
    samples = []
    coordinates = []
    
    # Gerar coordenadas interpoladas
    for i in range(num_samples):
        fraction = i / (num_samples - 1)
        lat, lon = interpolate_point(start, end, fraction)
        coordinates.append((lat, lon))
    
    # Obter elevações
    print(f"Obtendo elevações para {num_samples} pontos...")
    elevations = get_elevations_batch(coordinates)
    
    # Calcular distâncias acumuladas
    total_distance = 0
    prev_lat, prev_lon = coordinates[0]
    
    for i, (lat, lon) in enumerate(coordinates):
        if i > 0:
            total_distance += haversine_distance(prev_lat, prev_lon, lat, lon)
        
        samples.append({
            "d_km": round(total_distance, 2),
            "lat": round(lat, 6),
            "lon": round(lon, 6),
            "elev_m": round(elevations[i], 1) if elevations[i] is not None else 0
        })
        
        prev_lat, prev_lon = lat, lon
    
    return samples


def project_feature_to_section(feature: Dict, samples: List[Dict]) -> Dict:
    """Projeta um feature na seção, encontrando o ponto mais próximo."""
    min_dist = float('inf')
    best_sample = None
    
    for sample in samples:
        dist = haversine_distance(feature["lat"], feature["lon"], sample["lat"], sample["lon"])
        if dist < min_dist:
            min_dist = dist
            best_sample = sample
    
    if best_sample:
        feature["d_km"] = best_sample["d_km"]
        feature["elev_m"] = best_sample["elev_m"]
    
    return feature


def generate_profile(section: Dict, features: List[Dict], section_id: str, title: str) -> Dict:
    """Gera um perfil completo com amostras e features projetados."""
    print(f"\nGerando perfil: {title}")
    print(f"De {section['start']['name']} até {section['end']['name']}")
    
    # Gerar amostras
    samples = generate_profile_samples(section["start"], section["end"], num_samples=800)
    
    # Projetar features
    projected_features = []
    for feature in features:
        projected = project_feature_to_section(feature.copy(), samples)
        projected_features.append(projected)
    
    # Ordenar features por distância
    projected_features.sort(key=lambda x: x.get("d_km", 0))
    
    profile = {
        "section_id": section_id,
        "title": title,
        "start": section["start"],
        "end": section["end"],
        "total_distance_km": samples[-1]["d_km"] if samples else 0,
        "min_elevation_m": min(s["elev_m"] for s in samples) if samples else 0,
        "max_elevation_m": max(s["elev_m"] for s in samples) if samples else 0,
        "samples": samples,
        "features": projected_features
    }
    
    return profile


def main():
    """Função principal para gerar os perfis."""
    import os
    
    # Criar diretório de saída
    output_dir = os.path.join(os.path.dirname(__file__), "..", "client", "src", "data", "profiles")
    os.makedirs(output_dir, exist_ok=True)
    
    # Gerar perfil Leste-Oeste
    profile_ew = generate_profile(
        SECTION_EW,
        FEATURES_EW,
        "palestine_profile_ew",
        "Seção Leste–Oeste"
    )
    
    ew_path = os.path.join(output_dir, "palestine_profile_ew.json")
    with open(ew_path, "w", encoding="utf-8") as f:
        json.dump(profile_ew, f, ensure_ascii=False, indent=2)
    print(f"Perfil EW salvo em: {ew_path}")
    
    # Gerar perfil Norte-Sul
    profile_ns = generate_profile(
        SECTION_NS,
        FEATURES_NS,
        "palestine_profile_ns",
        "Seção Norte–Sul"
    )
    
    ns_path = os.path.join(output_dir, "palestine_profile_ns.json")
    with open(ns_path, "w", encoding="utf-8") as f:
        json.dump(profile_ns, f, ensure_ascii=False, indent=2)
    print(f"Perfil NS salvo em: {ns_path}")
    
    print("\n✅ Perfis gerados com sucesso!")
    print(f"EW: {profile_ew['total_distance_km']:.1f} km, {profile_ew['min_elevation_m']:.0f}m a {profile_ew['max_elevation_m']:.0f}m")
    print(f"NS: {profile_ns['total_distance_km']:.1f} km, {profile_ns['min_elevation_m']:.0f}m a {profile_ns['max_elevation_m']:.0f}m")


if __name__ == "__main__":
    main()
