export const comunas = [
  'Concepción',
  'San Pedro de la Paz',
  'Chiguayante',
  'Talcahuano',
  'Hualpén',
  'Otra comuna del Biobío',
] as const

export const propertyTypes = [
  { value: 'departamento', label: 'Departamento' },
  { value: 'casa', label: 'Casa' },
] as const

export const conditions = [
  { value: 'retoques', label: 'Necesita retoques' },
  { value: 'lista', label: 'Lista para mostrar' },
] as const

export const objectives = [
  {
    value: 'airbnb',
    label: 'Airbnb / Booking',
    focus: 'Ambientación para fotos, reservas y limpieza entre huéspedes.',
  },
  {
    value: 'arriendo',
    label: 'Arriendo fijo',
    focus: 'Presentación clara, filtro de arrendatarios y administración mensual.',
  },
  {
    value: 'venta',
    label: 'Venta',
    focus: 'Home staging y fotografía para llegar a más compradores.',
  },
] as const

export type PropertyType = (typeof propertyTypes)[number]['value']
export type Condition = (typeof conditions)[number]['value']
export type Objective = (typeof objectives)[number]['value']

export const ESTIMATE_SCALE_MAX = 35

const increaseByCondition: Record<Condition, { min: number; max: number }> = {
  retoques: { min: 22, max: 30 },
  lista: { min: 15, max: 20 },
}

const daysByCondition: Record<Condition, { min: number; max: number }> = {
  retoques: { min: 10, max: 15 },
  lista: { min: 5, max: 7 },
}

const extraDaysByType: Record<PropertyType, number> = {
  departamento: 0,
  casa: 5,
}

export function estimateImprovement(condition: Condition, propertyType: PropertyType) {
  const increase = increaseByCondition[condition]
  const days = daysByCondition[condition]

  return {
    increaseMin: increase.min,
    increaseMax: increase.max,
    daysMin: days.min,
    daysMax: days.max + extraDaysByType[propertyType],
  }
}

export function findLabel<T extends string>(options: readonly { value: T; label: string }[], value: T) {
  return options.find((option) => option.value === value)?.label ?? value
}
