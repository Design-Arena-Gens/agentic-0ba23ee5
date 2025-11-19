"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  Flame,
  HandHeart,
  Leaf,
  Palette,
  Sparkles,
  Sprout,
  Star,
  Wand2,
} from "lucide-react";

type Scent = {
  id: string;
  name: string;
  notes: string;
  mood: string;
  intensity: "Suave" | "Media" | "Intensa";
};

type ColorOption = {
  id: string;
  name: string;
  hex: string;
  vibe: string;
};

type Vessel = {
  id: string;
  name: string;
  material: string;
  finish: string;
  price: number;
  description: string;
};

type Wick = {
  id: string;
  name: string;
  description: string;
  price: number;
};

type Topper = {
  id: string;
  name: string;
  description: string;
  price: number;
};

const scents: Scent[] = [
  {
    id: "lavanda-cedro",
    name: "Lavanda & Cedro Azul",
    notes: "Lavanda provenzal, higo fresco y cedro del atlas.",
    mood: "Serenidad nocturna para relajarte antes de dormir.",
    intensity: "Suave",
  },
  {
    id: "citrus-te",
    name: "Cítricos & Té Blanco",
    notes: "Bergamota, té blanco, pétalos de jazmín y almizcle suave.",
    mood: "Energía luminosa para empezar el día con claridad.",
    intensity: "Media",
  },
  {
    id: "santal-ambar",
    name: "Sándalo & Ámbar Dourado",
    notes: "Sándalo australiano, cardamomo y ámbar dorado.",
    mood: "Abrazo cálido para ambientes sofisticados y acogedores.",
    intensity: "Media",
  },
  {
    id: "bosque-brumoso",
    name: "Bosque Brumoso",
    notes: "Pino gris, salvia, musgo islandés y humo de leña suave.",
    mood: "Aromas profundos que recuerdan una cabaña en la montaña.",
    intensity: "Intensa",
  },
];

const colors: ColorOption[] = [
  {
    id: "marfil",
    name: "Marfil Lunar",
    hex: "#f3ede6",
    vibe: "Minimalismo cálido y elegante.",
  },
  {
    id: "rosa-damasco",
    name: "Rosa Damasco",
    hex: "#f6d7d0",
    vibe: "Romántico y sofisticado, ideal para regalos.",
  },
  {
    id: "verde-salvia",
    name: "Salvia Brumosa",
    hex: "#cfe1d6",
    vibe: "Conexión botánica con un toque orgánico.",
  },
  {
    id: "azul-noche",
    name: "Azul Constelación",
    hex: "#d4dcf5",
    vibe: "Inspiración nocturna con matiz celestial.",
  },
];

const vessels: Vessel[] = [
  {
    id: "ceramica-mate",
    name: "Cerámica Mate",
    material: "Hecha a mano en gres chamotado",
    finish: "Tacto sedoso en tono arena",
    price: 6,
    description: "La favorita para coleccionistas; reutilizable como maceta.",
  },
  {
    id: "vidrio-ambler",
    name: "Vidrio Ámbar",
    material: "Vidrio reciclado soplado artesanalmente",
    finish: "Brillo cálido traslúcido",
    price: 4,
    description: "Ideal para lograr una iluminación envolvente.",
  },
  {
    id: "cemento-terrazo",
    name: "Terrazo Mineral",
    material: "Base de cemento blanco y agregados de mármol",
    finish: "Pulido satinado con destellos minerales",
    price: 8,
    description: "Pieza statement para espacios contemporáneos.",
  },
];

const wicks: Wick[] = [
  {
    id: "algodon",
    name: "Algodón Orgánico",
    description: "Quema silenciosa y estable, libre de plomo.",
    price: 0,
  },
  {
    id: "madera",
    name: "Madera de Cerezo",
    description: "Crujido suave estilo chimenea, ideal para rituales.",
    price: 4,
  },
  {
    id: "eco-dual",
    name: "Eco Dual",
    description: "Mezcla de algodón y lino para mayor difusión aromática.",
    price: 5,
  },
];

const toppers: Topper[] = [
  {
    id: "sin-botanicos",
    name: "Sin botánicos",
    description: "Acabado liso minimalista para una estética limpia.",
    price: 0,
  },
  {
    id: "petalos-rosas",
    name: "Pétalos de Rosa & Hibisco",
    description: "Flores comestibles deshidratadas para rituales románticos.",
    price: 3,
  },
  {
    id: "citrus-conf",
    name: "Cítricos Confitados",
    description: "Rodajas de lima y naranja cristalizadas, toque brillante.",
    price: 2,
  },
  {
    id: "sal-marina",
    name: "Sal Marina & Lavanda",
    description: "Cristales purificantes con lavanda francesa en hebras.",
    price: 3,
  },
];

const BASE_PRICE = 28;
const GIFT_WRAP_PRICE = 6;
const SUBSCRIPTION_DISCOUNT = 0.12;
const MAX_MESSAGE_CHARS = 42;

const formatCurrency = (value: number) =>
  value.toLocaleString("es-ES", { style: "currency", currency: "EUR" });

export default function Home() {
  const [scentId, setScentId] = useState<Scent["id"]>(scents[0]?.id ?? "");
  const [colorId, setColorId] = useState<ColorOption["id"]>(colors[0]?.id ?? "");
  const [vesselId, setVesselId] = useState<Vessel["id"]>(vessels[0]?.id ?? "");
  const [wickId, setWickId] = useState<Wick["id"]>(wicks[0]?.id ?? "");
  const [topperId, setTopperId] = useState<Topper["id"]>(toppers[0]?.id ?? "");
  const [giftWrap, setGiftWrap] = useState(true);
  const [subscription, setSubscription] = useState(false);
  const [personalMessage, setPersonalMessage] = useState("Con amor, Luna");
  const [quantity, setQuantity] = useState(1);

  const scent = useMemo(
    () => scents.find((item) => item.id === scentId) ?? scents[0],
    [scentId],
  );
  const color = useMemo(
    () => colors.find((item) => item.id === colorId) ?? colors[0],
    [colorId],
  );
  const vessel = useMemo(
    () => vessels.find((item) => item.id === vesselId) ?? vessels[0],
    [vesselId],
  );
  const wick = useMemo(
    () => wicks.find((item) => item.id === wickId) ?? wicks[0],
    [wickId],
  );
  const topper = useMemo(
    () => toppers.find((item) => item.id === topperId) ?? toppers[0],
    [topperId],
  );

  const { unitPrice, subtotal, discount, total } = useMemo(() => {
    const extras =
      vessel.price +
      wick.price +
      topper.price +
      (giftWrap ? GIFT_WRAP_PRICE : 0);
    const computedUnit = BASE_PRICE + extras;
    const computedSubtotal = computedUnit * quantity;
    const computedDiscount = subscription
      ? computedSubtotal * SUBSCRIPTION_DISCOUNT
      : 0;
    const computedTotal = computedSubtotal - computedDiscount;

    return {
      unitPrice: computedUnit,
      subtotal: computedSubtotal,
      discount: computedDiscount,
      total: computedTotal,
    };
  }, [giftWrap, quantity, subscription, topper.price, vessel.price, wick.price]);

  const charactersLeft = MAX_MESSAGE_CHARS - personalMessage.length;

  return (
    <main className="relative pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 select-none">
        <div className="mx-auto h-[520px] max-w-5xl rounded-[3rem] bg-gradient-to-r from-amber-100/70 via-rose-100/60 to-slate-100 blur-3xl" />
      </div>

      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pt-16 sm:pt-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
          <div className="flex-1 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-white/60 px-4 py-2 text-sm font-medium text-amber-900 shadow-sm shadow-amber-200/70 backdrop-blur">
              <Sparkles className="h-4 w-4 text-amber-600" />
              Velas artesanales personalizadas a tu medida
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Diseña tu vela <span className="text-amber-700">Luz de Luna</span>{" "}
              en menos de 5 minutos.
            </h1>
            <p className="max-w-2xl text-lg text-stone-600 sm:text-xl">
              Elige aromas botánicos, paletas de color y recipientes exclusivos.
              Cada pieza se vierte a mano en nuestro taller y viaja con una
              dedicatoria personalizada.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#personalizador"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-700 px-6 py-3 text-base font-semibold text-amber-50 shadow-lg shadow-amber-200 transition hover:bg-amber-800"
              >
                Diseñar mi vela
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#coleccion"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-200 px-6 py-3 text-base font-semibold text-amber-800 transition hover:border-amber-300 hover:bg-white"
              >
                Ver colección curada
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-stone-500">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-amber-600" />
                Cera de soya europea + aceites esenciales
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-emerald-600" />
                Producción neutra en carbono
              </div>
              <div className="flex items-center gap-2">
                <HandHeart className="h-4 w-4 text-rose-600" />
                Hecho a mano en lotes pequeños
              </div>
            </div>
          </div>
          <div className="relative flex-1">
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-amber-200/60 via-white to-stone-200 blur-2xl" />
            <div className="relative mx-auto w-full max-w-md rounded-3xl bg-white/80 p-6 shadow-2xl shadow-amber-200/70 ring-1 ring-white/40 backdrop-blur">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-stone-400">
                <span>Edición Ritual</span>
                <span>Serie 015</span>
              </div>
              <div className="mt-6 flex flex-col items-center gap-4">
                <div className="relative flex h-64 w-full items-end justify-center rounded-3xl bg-gradient-to-br from-stone-100 via-amber-50 to-white">
                  <div className="absolute inset-x-12 bottom-10 h-40 rounded-full bg-black/5 blur-2xl" />
                  <div className="relative flex flex-col items-center">
                    <div className="h-12 w-1 rounded-full bg-gradient-to-b from-amber-200 to-amber-500 shadow-md shadow-amber-200" />
                    <div
                      className="mt-2 h-48 w-32 rounded-[2.75rem] border border-white/70 shadow-2xl shadow-amber-200/40 transition-all duration-500"
                      style={{ background: color.hex }}
                    >
                      <div className="flex h-full flex-col items-center justify-end rounded-[2.75rem] border border-white/60 bg-white/50 px-6 pb-10 text-center text-sm font-medium text-stone-700">
                        <span className="text-xs uppercase tracking-[0.25em] text-stone-400">
                          {scent.intensity}
                        </span>
                        <span className="mt-2 text-base font-semibold leading-tight">
                          {scent.name}
                        </span>
                        <span className="mt-2 text-[11px] uppercase tracking-[0.35em] text-stone-500">
                          {personalMessage.slice(0, 18)}
                        </span>
                      </div>
                    </div>
                    <div className="mt-6 h-2 w-32 rounded-full bg-amber-100 shadow-inner shadow-white/60" />
                  </div>
                </div>
                <p className="text-center text-sm text-stone-500">
                  Aromas infusionados en frío · 55 horas de combustión · Lotes
                  numerados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="personalizador"
        className="mx-auto mt-16 max-w-6xl rounded-[3rem] bg-white/90 px-6 py-12 shadow-2xl shadow-amber-100 ring-1 ring-amber-100 backdrop-blur sm:px-10 lg:px-16"
      >
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="flex-1 space-y-12">
            <header className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-stone-100">
                Paso a paso
              </span>
              <h2 className="text-3xl font-semibold text-stone-900 sm:text-4xl">
                Personaliza cada detalle de tu vela
              </h2>
              <p className="max-w-xl text-base text-stone-500">
                Selecciona combinación de aromas, color, recipiente y añade un
                mensaje especial. Preparamos tu vela en 72 h y enviamos fotos del
                proceso artesanal.
              </p>
            </header>

            <div className="space-y-10">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                  01 · Bouquet aromático
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {scents.map((option) => {
                    const isActive = option.id === scent.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setScentId(option.id)}
                        className={`group rounded-2xl border p-5 text-left transition focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${
                          isActive
                            ? "border-amber-400 bg-amber-50 shadow-lg shadow-amber-100"
                            : "border-stone-200 bg-white hover:border-amber-200/80 hover:bg-amber-50/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-base font-semibold text-stone-900">
                            {option.name}
                          </p>
                          {isActive ? (
                            <Sparkles className="h-4 w-4 text-amber-600" />
                          ) : (
                            <Sprout className="h-4 w-4 text-stone-300 group-hover:text-amber-400" />
                          )}
                        </div>
                        <p className="mt-3 text-sm text-stone-500">
                          {option.notes}
                        </p>
                        <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-stone-400">
                          <span>{option.mood}</span>
                          <span>{option.intensity}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-10 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                    02 · Paleta cromática
                  </h3>
                  <p className="mt-2 text-sm text-stone-500">
                    Selecciona el tono que mejor combine con tu espacio o evento.
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {colors.map((option) => {
                      const isActive = option.id === color.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setColorId(option.id)}
                          className={`flex items-center gap-4 rounded-2xl border px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${
                            isActive
                              ? "border-amber-400 bg-amber-50 shadow-inner shadow-amber-100"
                              : "border-stone-200 bg-white hover:border-amber-200/80 hover:bg-amber-50/40"
                          }`}
                        >
                          <span
                            className="grid h-12 w-12 place-items-center rounded-2xl border border-white/60 shadow-inner shadow-black/10"
                            style={{ backgroundColor: option.hex }}
                          >
                            <Palette className="h-5 w-5 text-white drop-shadow" />
                          </span>
                          <div className="flex flex-col items-start">
                            <span className="text-sm font-semibold text-stone-800">
                              {option.name}
                            </span>
                            <span className="text-xs text-stone-500">
                              {option.vibe}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                    03 · Recipiente statement
                  </h3>
                  <div className="mt-4 space-y-3">
                    {vessels.map((option) => {
                      const isActive = option.id === vessel.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setVesselId(option.id)}
                          className={`w-full rounded-2xl border px-5 py-4 text-left transition focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${
                            isActive
                              ? "border-amber-400 bg-amber-50 shadow-lg shadow-amber-100"
                              : "border-stone-200 bg-white hover:border-amber-200/80 hover:bg-amber-50/40"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-base font-semibold text-stone-900">
                                {option.name}
                              </p>
                              <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                                {option.material}
                              </p>
                            </div>
                            <span className="text-sm font-semibold text-amber-700">
                              {option.price > 0
                                ? `+${formatCurrency(option.price)}`
                                : "Incluida"}
                            </span>
                          </div>
                          <p className="mt-3 text-sm text-stone-500">
                            {option.description}
                          </p>
                          <p className="mt-2 text-xs text-stone-400">
                            Acabado: {option.finish}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid gap-10 lg:grid-cols-2">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                      04 · Tipo de mecha
                    </h3>
                    <div className="mt-3 space-y-3">
                      {wicks.map((option) => {
                        const isActive = option.id === wick.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setWickId(option.id)}
                            className={`w-full rounded-2xl border px-4 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${
                              isActive
                                ? "border-amber-400 bg-amber-50 shadow-inner shadow-amber-100/70"
                                : "border-stone-200 bg-white hover:border-amber-200/80 hover:bg-amber-50/40"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-stone-900">
                                {option.name}
                              </span>
                              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">
                                {option.price > 0
                                  ? `+${formatCurrency(option.price)}`
                                  : "Incluida"}
                              </span>
                            </div>
                            <p className="mt-2 text-sm text-stone-500">
                              {option.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                      05 · Corona botánica
                    </h3>
                    <div className="mt-3 space-y-3">
                      {toppers.map((option) => {
                        const isActive = option.id === topper.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setTopperId(option.id)}
                            className={`w-full rounded-2xl border px-4 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 ${
                              isActive
                                ? "border-amber-400 bg-amber-50 shadow-inner shadow-amber-100"
                                : "border-stone-200 bg-white hover:border-amber-200/80 hover:bg-amber-50/40"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-stone-900">
                                {option.name}
                              </span>
                              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">
                                {option.price > 0
                                  ? `+${formatCurrency(option.price)}`
                                  : "Incluida"}
                              </span>
                            </div>
                            <p className="mt-2 text-sm text-stone-500">
                              {option.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                      06 · Dedicatoria grabada
                    </h3>
                    <div className="mt-3 rounded-2xl border border-stone-200 bg-white px-4 py-4 shadow-inner shadow-stone-100">
                      <textarea
                        value={personalMessage}
                        onChange={(event) =>
                          setPersonalMessage(
                            event.target.value.slice(0, MAX_MESSAGE_CHARS),
                          )
                        }
                        placeholder="Escribe un mensaje especial (máx. 42 caracteres)"
                        className="h-32 w-full resize-none rounded-2xl border border-transparent bg-stone-100 px-4 py-3 text-sm text-stone-700 outline-none transition focus:border-amber-400 focus:bg-white focus:shadow-md focus:shadow-amber-100"
                      />
                      <div className="mt-2 flex items-center justify-between text-xs text-stone-400">
                        <span>
                          Mensaje grabado sobre tapa de madera con láser fino.
                        </span>
                        <span>
                          {charactersLeft >= 0
                            ? `${charactersLeft} caracteres`
                            : "Límite alcanzado"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                      07 · Cantidad & envoltura
                    </h3>
                    <div className="mt-3 space-y-4 rounded-2xl border border-stone-200 bg-white px-5 py-5 shadow-inner shadow-stone-100">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="quantity"
                          className="text-sm font-semibold text-stone-800"
                        >
                          Cantidad
                        </label>
                        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
                          {quantity} vela{quantity > 1 ? "s" : ""}
                        </span>
                      </div>
                      <input
                        id="quantity"
                        type="range"
                        min={1}
                        max={6}
                        value={quantity}
                        onChange={(event) =>
                          setQuantity(Number(event.target.value))
                        }
                        className="w-full accent-amber-500"
                      />
                      <div className="flex items-center justify-between text-xs text-stone-400">
                        <span>Ideal para regalos en grupos pequeños.</span>
                        <span>Máx. 6 por pedido</span>
                      </div>
                      <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-amber-200/80 bg-amber-50/40 px-4 py-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-semibold text-stone-800">
                              Envoltura regalo botánica
                            </p>
                            <p className="text-xs text-stone-500">
                              Papel hecho a mano, ramitas aromáticas y tarjeta
                              tipográfica.
                            </p>
                          </div>
                          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">
                            +{formatCurrency(GIFT_WRAP_PRICE)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setGiftWrap((prev) => !prev)}
                          className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] transition ${
                            giftWrap
                              ? "border-amber-500 bg-amber-600 text-amber-50 shadow-lg shadow-amber-200"
                              : "border-stone-300 bg-white text-stone-500 hover:border-amber-300 hover:text-amber-600"
                          }`}
                        >
                          {giftWrap ? "Activado" : "Activar"}
                        </button>
                      </div>
                      <div className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-4">
                        <div>
                          <p className="text-sm font-semibold text-stone-800">
                            Suscripción trimestral
                          </p>
                          <p className="text-xs text-stone-500">
                            Ahorra 12% y recibe blends exclusivos cada estación.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSubscription((prev) => !prev)}
                          className={`relative inline-flex h-8 w-16 items-center rounded-full p-1 transition ${
                            subscription
                              ? "bg-amber-600 shadow-inner shadow-amber-200"
                              : "bg-stone-200"
                          }`}
                          aria-pressed={subscription}
                        >
                          <span
                            className={`inline-block h-6 w-6 rounded-full bg-white shadow transition ${
                              subscription ? "translate-x-8" : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="w-full max-w-sm flex-shrink-0 space-y-8 rounded-[2.5rem] border border-amber-100 bg-stone-50/60 p-6 shadow-xl shadow-amber-100 backdrop-blur lg:sticky lg:top-10">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-700">
                Resumen
              </span>
              <h3 className="text-2xl font-semibold text-amber-900">
                Orden personalizada
              </h3>
              <p className="text-sm text-stone-500">
                Revisamos manualmente cada detalle antes de la producción.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl bg-white p-5 shadow-inner shadow-amber-100">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    {scent.name}
                  </p>
                  <p className="text-xs text-stone-500">{scent.notes}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-400">
                  {scent.intensity}
                </span>
              </div>
              <div className="grid gap-2 text-sm text-stone-500">
                <p>
                  <span className="font-semibold text-stone-700">Color: </span>
                  {color.name}
                </p>
                <p>
                  <span className="font-semibold text-stone-700">Recipiente: </span>
                  {vessel.name}
                </p>
                <p>
                  <span className="font-semibold text-stone-700">Mecha: </span>
                  {wick.name}
                </p>
                <p>
                  <span className="font-semibold text-stone-700">Corona: </span>
                  {topper.name}
                </p>
                <p>
                  <span className="font-semibold text-stone-700">
                    Mensaje grabado:{" "}
                  </span>
                  {personalMessage || "—"}
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-3xl bg-white p-6 shadow-inner shadow-amber-100">
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Precio base</span>
                <span>{formatCurrency(BASE_PRICE)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Personalización</span>
                <span>
                  {formatCurrency(
                    unitPrice - BASE_PRICE - (giftWrap ? GIFT_WRAP_PRICE : 0),
                  )}
                </span>
              </div>
              {giftWrap && (
                <div className="flex items-center justify-between text-sm text-stone-600">
                  <span>Envoltura regalo</span>
                  <span>{formatCurrency(GIFT_WRAP_PRICE)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Subtotal ({quantity})</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-sm font-semibold text-emerald-600">
                  <span>Descuento suscripción</span>
                  <span>-{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-t border-dashed border-amber-200 pt-4 text-lg font-semibold text-amber-900">
                <span>Total a pagar</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <p className="text-xs text-stone-400">
                Envío carbono neutro incluido a partir de 60 €. Producción en 3
                días hábiles.
              </p>
              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-700 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-amber-50 shadow-lg shadow-amber-200 transition hover:bg-amber-800"
              >
                Añadir al carrito
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-3xl border border-amber-100 bg-amber-50/60 p-5 text-sm text-stone-600 shadow-inner shadow-amber-100">
              <p className="font-semibold text-amber-900">Incluye:</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>• Ritual de encendido y playlist curada</li>
                <li>• Tarjeta con instrucciones de cuidado</li>
                <li>• Refill con 15% de descuento</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section
        id="coleccion"
        className="mx-auto mt-20 flex max-w-6xl flex-col gap-12 px-6 lg:flex-row lg:items-start"
      >
        <div className="flex-1 space-y-6 rounded-[2.5rem] border border-stone-200/70 bg-white/80 p-8 shadow-2xl shadow-amber-100 backdrop-blur">
          <h2 className="text-3xl font-semibold text-stone-900">
            Colecciones curadas
          </h2>
          <div className="grid gap-4 text-sm text-stone-600 sm:grid-cols-3">
            <div className="rounded-2xl border border-stone-100 bg-stone-50/80 p-4 shadow-inner shadow-stone-100">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">
                Amanecer Brumoso
              </p>
              <p className="mt-2 text-stone-600">
                Bergamota, pera helada y flor de naranjo. Envase salvia mate.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-100 bg-stone-50/80 p-4 shadow-inner shadow-stone-100">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">
                Solsticio Íntimo
              </p>
              <p className="mt-2 text-stone-600">
                Ámbar negro, cachemira y haba tonka. Recipiente terrazo mineral.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-100 bg-stone-50/80 p-4 shadow-inner shadow-stone-100">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-600">
                Jardín Lunar
              </p>
              <p className="mt-2 text-stone-600">
                Peonía, grosella y almizcle blanco en vidrio ámbar translúcido.
              </p>
            </div>
          </div>
          <p className="text-sm text-stone-500">
            Inspírate con nuestros rituales listos y ajusta cada detalle en el
            personalizador. También ofrecemos kits corporativos con branding en
            bajo relieve.
          </p>
        </div>
        <div className="flex-1 space-y-6 rounded-[2.5rem] border border-stone-200/70 bg-white/80 p-8 shadow-2xl shadow-amber-100 backdrop-blur">
          <h2 className="text-3xl font-semibold text-stone-900">
            Experiencia Luz de Luna
          </h2>
          <div className="space-y-4 text-sm text-stone-600">
            <div className="flex items-start gap-3 rounded-2xl border border-stone-100 bg-white/60 p-4 shadow-inner shadow-stone-100">
              <Wand2 className="mt-1 h-6 w-6 text-amber-600" />
              <div>
                <p className="font-semibold text-stone-800">
                  Diseño asistido por perfumistas
                </p>
                <p>
                  Te acompañamos con recomendaciones sensoriales y armonía
                  cromática para lograr piezas memorables.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-stone-100 bg-white/60 p-4 shadow-inner shadow-stone-100">
              <Clock className="mt-1 h-6 w-6 text-amber-600" />
              <div>
                <p className="font-semibold text-stone-800">
                  Reporte de producción en vivo
                </p>
                <p>
                  Recibe fotos y notas del vertido, pulido y curado para
                  conectar con la historia de tu vela.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-stone-100 bg-white/60 p-4 shadow-inner shadow-stone-100">
              <Star className="mt-1 h-6 w-6 text-amber-600" />
              <div>
                <p className="font-semibold text-stone-800">
                  Refill y reciclaje consciente
                </p>
                <p>
                  Devuelve tu recipiente y recibe un refill con 15% de descuento
                  o transforma la pieza en decoración.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl space-y-10 px-6">
        <div className="rounded-[2.5rem] border border-stone-200/70 bg-white/80 p-8 shadow-2xl shadow-amber-100 backdrop-blur">
          <h2 className="text-3xl font-semibold text-stone-900">
            Lo que dicen quienes encienden Luz de Luna
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "El proceso personalizado es maravilloso. Recibí fotos del vertido y la vela llegó con un aroma perfecto para mi estudio.",
                author: "Valeria, interiorista en Barcelona",
              },
              {
                quote:
                  "Las velas para nuestro evento corporativo fueron un éxito. Grabado impecable y fragancias que todos comentaron.",
                author: "Diego, director creativo",
              },
              {
                quote:
                  "Me suscribí para recibir una vela cada estación. Siempre descubro combinaciones botánicas nuevas y sostenibles.",
                author: "Camila, taller de cerámica",
              },
            ].map((testimonial) => (
              <figure
                key={testimonial.author}
                className="flex h-full flex-col justify-between rounded-2xl border border-stone-100 bg-white/60 p-6 shadow-inner shadow-stone-100"
              >
                <div className="flex items-center gap-2 text-amber-500">
                  <Star className="h-4 w-4 fill-amber-500" />
                  <Star className="h-4 w-4 fill-amber-500" />
                  <Star className="h-4 w-4 fill-amber-500" />
                  <Star className="h-4 w-4 fill-amber-500" />
                  <Star className="h-4 w-4 fill-amber-500" />
                </div>
                <blockquote className="mt-4 text-sm text-stone-600">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-stone-400">
                  {testimonial.author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-5xl px-6">
        <div className="rounded-[2.5rem] border border-stone-200/70 bg-gradient-to-br from-amber-100/80 via-white to-rose-100/70 p-10 shadow-2xl shadow-amber-100 backdrop-blur">
          <div className="flex flex-col gap-6 text-center sm:text-left sm:items-center sm:justify-between sm:flex-row">
            <div>
              <h2 className="text-3xl font-semibold text-stone-900">
                ¿Necesitas asesoría para un evento?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-stone-600">
                Diseñamos velas para bodas, lanzamientos de marca y rituales
                corporativos. Agenda una videollamada con nuestras perfumistas.
              </p>
            </div>
            <a
              href="mailto:hola@luzdeluna.art"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-stone-100 shadow-lg shadow-stone-400/30 transition hover:bg-stone-800"
            >
              Reservar asesoría
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
