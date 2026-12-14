import type { EngineeringNote } from "./writing";
import { landingTime, rateLabel } from "./offers";
import { getProjectBySlug } from "./projects";
import { createInventory, summarizeInventory } from "../scripts/inventory.mjs";

export const STOCK = "inventory-reorder-csv";
export const HANDOFF = "white-label-landing-page-checklist";
export const guideUrl = (slug: string) => `/writing/${slug}/`;
const snapshot = "https://github.com/MgnumX/MgnumX.github.io/blob/16b9f739070b9af21a5853e11e2525ccf1f26d2f";
const inventory = summarizeInventory(createInventory());
const items = inventory.queue.length;
const units = inventory.queue.reduce((sum, row) => sum + row.reorderQuantity, 0);

function related(slug: "retail-kpi-dashboard" | "webfactory") {
  const project = getProjectBySlug(slug);
  return { slug, name: project.name, url: project.repoUrl! };
}

export const GUIDES: EngineeringNote[] = [
  {
    slug: STOCK,
    date: "2026-12-14",
    dateModified: "2026-12-14",
    readingTime: { en: "2 min read", es: "2 min de lectura" },
    relatedRepo: related("retail-kpi-dashboard"),
    source: `${snapshot}/src/scripts/inventory.mjs`,
    title: {
      en: "How to turn an inventory CSV into a reorder list",
      es: "Cómo automatizar la reposición de inventario con un CSV",
    },
    seoTitle: {
      en: "Inventory reorder spreadsheet and CSV example | MgnumX",
      es: "Reposición de inventario en Excel y CSV | MgnumX",
    },
    tags: ["CSV", "Excel", "Inventory"],
    summary: {
      en: `Filter products at or below their reorder point. In this simulated hardware store, 1,240 SKUs become ${items} lines to review, totaling ${units} units. Download both files and check the math.`,
      es: `Filtra los productos cuyo stock sea igual o inferior al mínimo. En esta ferretería simulada, 1.240 referencias generan ${items} líneas de reposición y ${units} unidades por revisar. Descarga los dos archivos para comprobarlo.`,
    },
    seoDescription: {
      en: `Build a reorder list in Excel from 1,240 synthetic SKUs. Download the input CSV and the ${items}-row result, check the formula and spot edge cases.`,
      es: `Calcula qué reponer en Excel con 1.240 productos ficticios. Descarga el CSV de entrada y las ${items} filas del resultado para comprobar la fórmula paso a paso.`,
    },
    sections: {
      en: [
        { heading: "Which products need restocking?", paragraphs: [
          "Import the comma-separated file into Excel. Keep the SKU as text in column A and the product name in B. Check that stock in C and the reorder point in D are numbers. Use one row per SKU and warehouse.",
          "I used a threshold of 10 units and a target of 20. The sample includes 8 products at zero and 23 with positive stock at or below 10. A product with exactly 10 units qualifies. A filter for less than 10 would miss it.",
        ]},
        { heading: "How many units should you order?", paragraphs: [
          "In E2, enter the formula below and fill down. It returns the difference between the target and current stock only when the threshold is reached. Filter E for values above zero and sort by stock, then SKU. Use your spreadsheet’s local function name and separators.",
        ], code: "=IF(C2<=D2,2*D2-C2,0)" },
        { heading: "Check three boundary cases", paragraphs: [
          "FER-0001 is out of stock, so the suggestion is 20. FER-0010 has 10 left, so the list calls for 10 more. FER-0032 has 14 and stays off the list even though it is below the target of 20.",
          `Compare the SKUs against the output CSV. The sum of reorder_quantity should be ${units}. If a row is missing, check for duplicate SKUs, blank cells or quantities imported as text before trusting the total.`,
        ]},
        { heading: "When does it make sense to automate this?", paragraphs: [
          "A buyer can review this list before placing orders. The example deliberately fixes the thresholds and ignores open purchase orders, sales velocity and supplier lead times. Two incoming boxes can change the decision. Nothing is sent to suppliers.",
          `If you rebuild this list each week, send an anonymized sample and one expected result. I offer pilots ${rateLabel("business-automation", "en")} for one workflow, one input and one output. Connecting an ERP is quoted separately.`,
        ]},
      ],
      es: [
        { heading: "¿Qué productos hay que reponer?", paragraphs: [
          "Importa el archivo en Excel con la coma como separador. Conserva el código SKU como texto en la columna A y el nombre en B. Comprueba que el stock de C y el mínimo de D sean números. Usa una fila por producto y almacén.",
          "En la simulación fijé el mínimo en 10 unidades y el objetivo en 20. Hay 8 productos agotados y otros 23 con existencias entre 1 y 10. Si filtras solo los que tienen menos de 10, se te escapan los que acaban de llegar al mínimo.",
        ]},
        { heading: "¿Cuántas unidades pedir?", paragraphs: [
          "Escribe la fórmula en E2 y cópiala hacia abajo. Cuando el stock llega al mínimo, calcula cuánto falta para alcanzar el objetivo. Filtra las cantidades mayores que cero y ordena por stock y luego por SKU. Si tu configuración regional lo requiere, cambia los puntos y comas por comas.",
        ], code: "=SI(C2<=D2;2*D2-C2;0)" },
        { heading: "Comprueba tres casos antes de comprar", paragraphs: [
          "FER-0001 está agotado y necesita 20 unidades. FER-0010 tiene 10 y entra en la lista con otras 10. FER-0032 tiene 14 y queda fuera aunque todavía no llegue al objetivo de 20.",
          `Compara los códigos con el CSV de salida. La suma de reorder_quantity debe dar ${units}. Si falta un producto, revisa códigos repetidos, celdas en blanco y cantidades importadas como texto antes de confiar en el total.`,
        ]},
        { heading: "¿Cuándo conviene automatizarlo?", paragraphs: [
          "La lista sirve para revisar una compra. Esta simulación usa límites fijos y deja fuera los pedidos en camino, el ritmo de ventas y los plazos del proveedor. Dos cajas que llegan mañana pueden cambiar la decisión. El ejemplo no envía pedidos.",
          `Si preparas la misma lista cada semana, envíame una muestra anonimizada y un resultado esperado. Ofrezco pilotos ${rateLabel("business-automation","es")} para un proceso con una entrada y una salida. La conexión a un ERP se cotiza aparte.`,
        ]},
      ],
    },
  },
  {
    slug: HANDOFF,
    date: "2026-12-14",
    dateModified: "2026-12-14",
    readingTime: { en: "2 min read", es: "2 min de lectura" },
    relatedRepo: related("webfactory"),
    source: `${snapshot}/docs/phase-2.md`,
    title: {
      en: "A white-label landing page checklist for agencies",
      es: "Cómo encargar y revisar una landing de marca blanca",
    },
    seoTitle: {
      en: "White-label landing page checklist and brief | MgnumX",
      es: "Brief y checklist de landing de marca blanca | MgnumX",
    },
    tags: ["White-label", "QA", "Web"],
    summary: {
      en: `My ${rateLabel("landing","en")} white-label package covers one responsive landing page in one language, up to five sections and one consolidated revision. Your agency supplies approved designs and copy and keeps the client relationship.`,
      es: `Por ${rateLabel("landing","es")} implemento una landing adaptable de hasta cinco secciones en un idioma, con una ronda consolidada de cambios. La agencia entrega diseño y textos aprobados y gestiona la relación con su cliente.`,
    },
    seoDescription: {
      en: `Download an agency brief and review what a ${rateLabel("landing","en")} white-label landing page includes. Check mobile layouts, links, source files and the first preview deadline.`,
      es: `Descarga el brief de agencia y revisa qué incluye una landing de marca blanca por ${rateLabel("landing","es")}. Comprueba plazos, versión móvil, enlaces y código fuente.`,
    },
    sections: {
      en: [
        { heading: "What should the agency send?", paragraphs: [
          "Name one action, its exact destination and the person who can approve the page. For a workshop campaign, for example, a booking button could open an existing calendar. Include the final URL and the message a visitor should see.",
          "Send the approved layouts, copy, logo, licensed fonts and image files. Specify the target domain and who will publish. List the access needed in the brief and keep passwords and customer data out of it.",
        ]},
        { heading: "What starts the preview clock?", paragraphs: [
          landingTime.en,
          "The preview is the first review point. Send one consolidated list with the section, device width, expected result and observed behavior. The remaining 50% is due after approval and before handoff.",
        ]},
        { heading: "What should pass before sign-off?", paragraphs: [
          "At 390 and 1440 px, compare the page with the approved design after fonts load. Check the headline, price and primary button. Tab to each action and verify its destination. Review the page title, social preview and source files for unintended supplier branding.",
          "On an earlier version of my own agency page the Spanish headline extended to 318.8 px in 305 px of usable space. The page hid the overflow. Testing the heading itself exposed the problem. The linked QA report documents the fix. This example comes from my portfolio.",
        ]},
        { heading: "When should you request a different quote?", paragraphs: [
          `The handoff includes source, preview and a QA checklist. A new design, copywriting, a CMS, hosting or connecting the form to a CRM changes the scope. A site of up to three static pages in one language with a shared template is priced ${rateLabel("website","en")}.`,
        ]},
      ],
      es: [
        { heading: "¿Qué envía la agencia?", paragraphs: [
          "Define una acción, el destino exacto y quién tiene la última palabra. Para la campaña de un taller, por ejemplo, el botón de reserva podría abrir un calendario existente. Incluye el enlace definitivo y qué debería ver el visitante al abrirlo.",
          "Entrega las vistas aprobadas, los textos, el logotipo, las fuentes con licencia y las imágenes. Indica el dominio y quién publicará. Enumera los accesos necesarios en el brief y deja fuera las contraseñas y los datos de clientes.",
        ]},
        { heading: "¿Cuándo empieza el plazo de la primera versión?", paragraphs: [
          landingTime.es,
          "La primera versión abre la revisión. Envía una sola lista con sección, ancho de pantalla, resultado esperado y comportamiento observado. El 50 % restante se paga tras la aprobación y antes de la entrega final.",
        ]},
        { heading: "¿Qué revisar antes de aprobar?", paragraphs: [
          "A 390 y 1440 px, compara la página con el diseño aprobado después de cargar las fuentes. Revisa titular, precio y botón principal. Usa el tabulador para llegar a cada acción y comprueba su destino. Busca marcas accidentales del proveedor en el título, la tarjeta social y los archivos.",
          "En una versión anterior de mi página de agencias, el titular en español llegaba a 318,8 px en un espacio útil de 305 px. La página ocultaba el desborde. Medir el propio titular reveló el fallo. El informe enlazado documenta la corrección en este portafolio.",
        ]},
        { heading: "¿Cuándo hace falta otra cotización?", paragraphs: [
          `Entrego código fuente, vista previa y lista de comprobaciones. Diseño, redacción, CMS, alojamiento e integración del formulario con un CRM se cotizan aparte. Una web de hasta tres páginas estáticas en un idioma con una plantilla compartida se ofrece ${rateLabel("website","es")}.`,
        ]},
      ],
    },
  },
];
