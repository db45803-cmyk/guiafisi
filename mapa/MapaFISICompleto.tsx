// src/app/mapa/MapaFISICompleto.tsx
// -------------------------------------------------------------
// Mapa completo FISI (Next.js + Leaflet, CRS.Simple)
// Sistema de 3 pisos - NOMBRES DINÁMICOS POR PISO
// -------------------------------------------------------------

"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix para iconos de Leaflet en Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Sistema de nombres por piso
const getNombrePorPiso = (nombreBase: string, piso: number): string => {
  if (piso === 1) return nombreBase;
  
  // Para salones, cambiar el primer número (101 → 201 → 301)
  if (nombreBase.includes("Salón")) {
    return nombreBase.replace(/Salón (\d)(\d+)/, `Salón ${piso}$2`);
  }
  
  // Para otros elementos, agregar número de piso
  if (piso === 2) {
    const cambiosPiso2: { [key: string]: string } = {
      "Auditorio": "Comedor FISI",
      "Biblioteca FISI": "Aula Magna",
      "Centro de entrenamiento Huawei": "Centro de entrenamiento Huawei 2",
    };
    return cambiosPiso2[nombreBase] || `${nombreBase} 2`;
  }
  
  if (piso === 3) {
    const cambiosPiso3: { [key: string]: string } = {
      "Auditorio": "Almacén",
      "Biblioteca FISI": "Aula Magna 3",
      "Centro de entrenamiento Huawei": "Centro de entrenamiento Huawei 3",
    };
    return cambiosPiso3[nombreBase] || `${nombreBase} 3`;
  }
  
  return nombreBase;
};

// Elementos base (Piso 1)
const elementosBase = {
  // Salones NP
  "Salón 101": { coords: "110,8-168,9-168,57-112,58", tipo: "salones", color: "#fde68a" },
  "Salón 100": { coords: "50,89-106,91-104,142-48,137", tipo: "salones", color: "#fde68a" },
  "Salón 103": { coords: "216,56-215,12-275,11-276,56", tipo: "salones", color: "#fde68a" },
  "Salón 104": { coords: "278,11-340,14-340,60-277,60", tipo: "salones", color: "#fde68a" },
  "Salón 105": { coords: "343,11-406,13-407,59-344,60", tipo: "salones", color: "#fde68a" },
  "Salón 106": { coords: "405,11-471,15-476,62-408,60", tipo: "salones", color: "#fde68a" },
  "Salón 107": { coords: "403/97-474/97-478/148-402/146", tipo: "salones", color: "#fde68a" },
  "Salón 108": { coords: "335/97-404/98-405/146-338/145", tipo: "salones", color: "#fde68a" },
  "Salón 109": { coords: "236/95-295/97-299/144-233/146", tipo: "salones", color: "#fde68a" },
  "Salón de estudio": { coords: "106/92-108/139-46/142", tipo: "salones", color: "#dbeafe" },
  
  // Servicios
  "SS.HH. Primer Piso": { coords: "299/95-334/95-334/147-302/145", tipo: "servicios", color: "#a5f3fc" },
  "SS.HH. AP": { coords: "41/404-115/408-114/469-39/470", tipo: "servicios", color: "#a5f3fc" },
  "Cuarto de limpieza": { coords: "42/347-115/349-114/401-43/401", tipo: "servicios", color: "#cbd5e1" },
  
  // Áreas Comunes
  "Auditorio": { coords: "50/207-187/218-176/351-43/344", tipo: "areas-comunes", color: "#ef9a9a" },
  "Biblioteca FISI": { coords: "579/500-681/502-680/678-582/674", tipo: "areas-comunes", color: "#92400e" },
  
  // Administración
  "Unidad de servicios generales": { coords: "55/487-110/489-113/517-59/515", tipo: "administracion", color: "#fed7aa" },
  "Departamento académico de CC": { coords: "56/518-114/522-110/556-53/555", tipo: "administracion", color: "#fed7aa" },
  "CERSEU": { coords: "53/555-110/557-110/591-53/590", tipo: "administracion", color: "#fed7aa" },
  "DGA": { coords: "53/590-110/595-110/626-52/624", tipo: "administracion", color: "#fed7aa" },
  "Unidad de economía": { coords: "35/623-60/623-56/667-36/663", tipo: "administracion", color: "#fed7aa" },
  "Recepción AP": { coords: "94/661-110/659-107/692-96/692", tipo: "administracion", color: "#fed7aa" },
  
  // Salones AP
  "Laboratorio 1 AP": { coords: "510/516-575/519-578/569-508/565", tipo: "salones", color: "#bbf7d0" },
  "Salón 100 AP": { coords: "443/596-515/601-514/652-447/651", tipo: "salones", color: "#fde68a" },
  "Salón 101 AP": { coords: "375/595-445/601-445/654-374/651", tipo: "salones", color: "#fde68a" },
  "Salón 102 AP": { coords: "310/596-374/598-372/650-307/654", tipo: "salones", color: "#fde68a" },
  "Salón 103 AP": { coords: "236/591-312/594-306/649-237/650", tipo: "salones", color: "#fde68a" },
  "Salón 104 AP": { coords: "161/593-237/593-236/651-164/649", tipo: "salones", color: "#fde68a" },
  "Salón 105 AP": { coords: "448/514-505/518-503/566-449/565", tipo: "salones", color: "#fde68a" },
  "Salón 106 AP": { coords: "379/515-446/520-446/564-380/562", tipo: "salones", color: "#fde68a" },
  "Salón 107 AP": { coords: "308/511-376/513-376/562-308/561", tipo: "salones", color: "#fde68a" },
  "Salón 108 AP": { coords: "241/509-309/512-308/561-239/558", tipo: "salones", color: "#fde68a" },
  "Salón 109 AP": { coords: "169/507-241/511-238/558-170/556", tipo: "salones", color: "#fde68a" },
  
  "Centro de entrenamiento Huawei": { coords: "320/204-425/207-431/286-323/286", tipo: "areas-comunes", color: "#fecaca" },
};

// Elementos que aparecen en TODOS los pisos (sin cambios de nombre)
const elementosConstantes = {
  "Escaleras 1": { coords: "241/367-210/280-217/214-270/367", tipo: "areas-comunes", color: "#fca5a5" },
  "Escaleras 2": { coords: "170/11-215/11-216/58-169/57", tipo: "areas-comunes", color: "#fca5a5" },
  "Escaleras 3": { coords: "477/15-534/15-539/62-476/62", tipo: "areas-comunes", color: "#fca5a5" },
  "Escaleras 1 AP": { coords: "111/650-161/653-160/715-108/713", tipo: "areas-comunes", color: "#fca5a5" },
  "Escaleras 2 AP": { coords: "532/661-580/664-580/712-531/713", tipo: "areas-comunes", color: "#fca5a5" },
  "Escaleras 3 AP": { coords: "81/471-113/469-114/486-80/486", tipo: "areas-comunes", color: "#fca5a5" },
  "Escaleras entrada FISI": { coords: "65/713-106/714-109/742-68/742", tipo: "areas-comunes", color: "#fca5a5" },
  "Capilla de la FISI": { coords: "452/461-507/465-507/511-446/512", tipo: "areas-comunes", color: "#d8b4fe" },
  "Cancha sintética FISI": { coords: "493/117-623/117-625/327-497/330", tipo: "deportes", color: "#86efac" },
  "Ascensor NP": { coords: "202/47-214/47-215/60-202/60", tipo: "areas-comunes", color: "#6b7280" },
  "Ascensor AP": { coords: "189/406-206/408-210/430-189/430", tipo: "areas-comunes", color: "#6b7280" },
};

export default function MapaFISICompleto() {
  const mapRef = useRef<L.Map | null>(null);
  const gruposRef = useRef<{ [key: string]: L.LayerGroup }>({});
  const poligonosRef = useRef<{ [key: string]: L.Polygon }>({});
  const pisoActualRef = useRef<number>(1);
  const initializedRef = useRef<boolean>(false);

  useEffect(() => {
    if (initializedRef.current) return;
    
    const timer = setTimeout(() => {
      initializeMap();
    }, 100);

    return () => {
      clearTimeout(timer);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      initializedRef.current = false;
    };
  }, []);

  const initializeMap = () => {
    if (!document.getElementById("fisi-leaflet-map")) {
      console.error("Elemento del mapa no encontrado");
      return;
    }

    const IMG_W = 697;
    const IMG_H = 797;
    const imageBounds: L.LatLngBoundsExpression = [[0, 0], [IMG_H, IMG_W]];

    try {
      // Crear mapa
      mapRef.current = L.map("fisi-leaflet-map", {
        crs: L.CRS.Simple,
        minZoom: -2,
        maxZoom: 3,
        zoom: 0,
        center: [IMG_H / 2, IMG_W / 2],
        zoomControl: true,
      });

      // Inicializar grupos
      gruposRef.current = {
        salones: L.layerGroup(),
        servicios: L.layerGroup(),
        "areas-comunes": L.layerGroup(),
        administracion: L.layerGroup(),
        deportes: L.layerGroup(),
        computo: L.layerGroup(),
      };

      // Añadir grupos al mapa
      Object.values(gruposRef.current).forEach(grupo => {
        grupo.addTo(mapRef.current!);
      });

      const overlay = L.imageOverlay("/fisi-map.png", imageBounds).addTo(mapRef.current);
      mapRef.current.fitBounds(imageBounds);

      // Función para crear polígonos con nombre dinámico
      const crearPoligono = (nombreBase: string, coordenadasStr: string, color: string, grupo: L.LayerGroup, esConstante: boolean = false) => {
        const puntos = coordenadasStr
          .replace(/[()]/g, '')
          .split('-')
          .map(puntoStr => {
            const [x, y] = puntoStr.includes(',') 
              ? puntoStr.split(',').map(coord => parseFloat(coord.trim()))
              : puntoStr.split('/').map(coord => parseFloat(coord.trim()));
            const yInvertido = IMG_H - y;
            return [yInvertido, x] as [number, number];
          });

        const poly = L.polygon(puntos, {
          color,
          weight: 2,
          fillOpacity: 0.6,
          fillColor: color,
        });

        // Actualizar popup dinámicamente según el piso
        const actualizarPopup = () => {
          const nombreFinal = esConstante ? nombreBase : getNombrePorPiso(nombreBase, pisoActualRef.current);
          poly.bindPopup(`
            <div style="min-width: 180px; padding: 8px;">
              <h3 style="margin: 0 0 8px 0; color: #3B82F6; font-size: 14px;">${nombreFinal}</h3>
              <p style="margin: 0; color: #666; font-size: 12px;">Piso ${pisoActualRef.current}</p>
            </div>
          `);
        };

        actualizarPopup(); // Popup inicial

        poly.on("mouseover", () => poly.setStyle({ weight: 3, fillOpacity: 0.8 }));
        poly.on("mouseout", () => poly.setStyle({ weight: 2, fillOpacity: 0.6 }));

        poly.addTo(grupo);
        return { poly, actualizarPopup };
      };

      // Crear elementos constantes (siempre visibles, nombres fijos)
      Object.entries(elementosConstantes).forEach(([nombre, data]) => {
        const grupo = gruposRef.current[data.tipo];
        if (grupo) {
          const { poly } = crearPoligono(nombre, data.coords, data.color, grupo, true);
          poligonosRef.current[nombre] = poly;
        }
      });

      // Crear elementos base (nombres dinámicos por piso)
      Object.entries(elementosBase).forEach(([nombreBase, data]) => {
        const grupo = gruposRef.current[data.tipo];
        if (grupo) {
          const { poly, actualizarPopup } = crearPoligono(nombreBase, data.coords, data.color, grupo, false);
          poligonosRef.current[nombreBase] = poly;
          
          // Guardar función para actualizar popup cuando cambie el piso
          (poly as any).actualizarPopup = actualizarPopup;
        }
      });

      // Control de capas
      L.control.layers(
        { "Imagen (Plano)": overlay },
        {
          "Salones": gruposRef.current.salones,
          "Servicios": gruposRef.current.servicios,
          "Áreas Comunes": gruposRef.current["areas-comunes"],
          "Administración": gruposRef.current.administracion,
          "Deportes": gruposRef.current.deportes,
          "Cómputo": gruposRef.current.computo,
        },
        { collapsed: false }
      ).addTo(mapRef.current);

      // Control de pisos
      const PisoControl = L.Control.extend({
        onAdd: function() {
          const div = L.DomUtil.create("div", "piso-control");
          div.innerHTML = `
            <div style="
              background: rgba(255, 255, 255, 0.95); 
              padding: 10px; 
              border-radius: 8px; 
              font-size: 13px; 
              color: #111; 
              border: 2px solid #3B82F6;
              box-shadow: 0 2px 10px rgba(0,0,0,0.2);
              font-family: system-ui, -apple-system, sans-serif;
            ">
              <b style="display:block; margin-bottom:8px;">🏢 Piso ${pisoActualRef.current}</b>
              <div style="display: flex; gap: 6px;">
                <button id="piso1" style="padding: 6px 10px; border: 1px solid #3B82F6; background: #3B82F6; color: white; border-radius: 4px; cursor: pointer;">1</button>
                <button id="piso2" style="padding: 6px 10px; border: 1px solid #6B7280; background: white; color: #6B7280; border-radius: 4px; cursor: pointer;">2</button>
                <button id="piso3" style="padding: 6px 10px; border: 1px solid #6B7280; background: white; color: #6B7280; border-radius: 4px; cursor: pointer;">3</button>
              </div>
            </div>
          `;
          
          div.querySelector('#piso1')?.addEventListener('click', () => cambiarPiso(1));
          div.querySelector('#piso2')?.addEventListener('click', () => cambiarPiso(2));
          div.querySelector('#piso3')?.addEventListener('click', () => cambiarPiso(3));
          
          return div;
        }
      });

      new PisoControl({ position: "topleft" }).addTo(mapRef.current);

      // Leyenda AP/NP
      const LeyendaControl = L.Control.extend({
        onAdd: function() {
          const div = L.DomUtil.create("div", "leyenda-control");
          div.innerHTML = `
            <div style="
              background: rgba(255, 255, 255, 0.95); 
              padding: 8px; 
              border-radius: 8px; 
              font-size: 11px; 
              color: #111; 
              border: 1px solid #3B82F6;
              font-family: system-ui, -apple-system, sans-serif;
            ">
              <b style="display:block; margin-bottom:4px;">📋 Leyenda</b>
              <div>AP = Antiguo Pabellón</div>
              <div>NP = Nuevo Pabellón</div>
            </div>
          `;
          return div;
        }
      });

      new LeyendaControl({ position: "bottomleft" }).addTo(mapRef.current);

      initializedRef.current = true;

    } catch (error) {
      console.error("Error inicializando el mapa:", error);
    }
  };

  // Función para cambiar pisos
  const cambiarPiso = (nuevoPiso: number) => {
    pisoActualRef.current = nuevoPiso;

    // Actualizar todos los popups de elementos base
    Object.keys(elementosBase).forEach(nombreBase => {
      const poly = poligonosRef.current[nombreBase];
      if (poly && (poly as any).actualizarPopup) {
        (poly as any).actualizarPopup();
      }
    });

    // Actualizar texto del control
    const controlDiv = document.querySelector('.piso-control');
    if (controlDiv) {
      const title = controlDiv.querySelector('b');
      if (title) {
        title.textContent = `🏢 Piso ${nuevoPiso}`;
      }
      
      // Actualizar botones
      [1, 2, 3].forEach(piso => {
        const btn = controlDiv.querySelector(`#piso${piso}`) as HTMLButtonElement;
        if (btn) {
          if (piso === nuevoPiso) {
            btn.style.background = '#3B82F6';
            btn.style.color = 'white';
            btn.style.borderColor = '#3B82F6';
          } else {
            btn.style.background = 'white';
            btn.style.color = '#6B7280';
            btn.style.borderColor = '#6B7280';
          }
        }
      });
    }
  };

  return (
    <div
      id="fisi-leaflet-map"
      style={{
        width: "100%",
        height: "88vh",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    />
  );
}