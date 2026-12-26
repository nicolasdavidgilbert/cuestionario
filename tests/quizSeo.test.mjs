import assert from 'node:assert/strict'
import test from 'node:test'
import { quizHeading, quizKeyword, quizPageTitle } from '../src/lib/quizSeo.ts'

test('extracts the keyword from every kind of quiz title in the catalog', () => {
  const cases = {
    'RAID': 'RAID',
    'Tema 1: Digitalización y Transformación Digital': 'Digitalización y Transformación Digital',
    'Tema 2. Ética y política en la Antigua Grecia': 'Ética y política en la Antigua Grecia',
    'Tema 2: Realización de Consultas Básicas (1ª Parte)': 'Realización de Consultas Básicas',
    'Unidad Didáctica 1: Introducción a los Sistemas Operativos': 'Introducción a los Sistemas Operativos',
    'UD1: arquitectura de comunicaciones OSI-TCP/IP': 'arquitectura de comunicaciones OSI-TCP/IP',
    'RA1: Sistemas gestores de bases de datos e instalación de MySQL': 'Sistemas gestores de bases de datos e instalación de MySQL',
    'SGY - UT1: Adopción de pautas de seguridad informática': 'Adopción de pautas de seguridad informática',
    'Prueba de conocimientos sobre DNS': 'DNS',
    'Cuestionario de Enrutamiento sin clase – RIPv2': 'Enrutamiento sin clase – RIPv2',
    'Cuestionario de DHCP: Configuración dinámica de IP': 'DHCP: Configuración dinámica de IP',
    'Centro de Proceso de Datos (CPD)': 'Centro de Proceso de Datos (CPD)'
  }
  for (const [title, keyword] of Object.entries(cases)) assert.equal(quizKeyword(title), keyword)
})

test('keeps titles that only look like a prefix', () => {
  for (const title of ['Tema 1', 'Radiación', 'Temas transversales', 'RAID 5: paridad', 'UD1']) {
    assert.equal(quizKeyword(title), title)
  }
})

test('builds headings and search titles around the keyword', () => {
  assert.equal(quizHeading('Prueba de conocimientos sobre DNS'), 'Test de DNS')
  assert.equal(quizPageTitle('RAID', 'Fundamentos de hardware'), 'Test de RAID con soluciones · Fundamentos de hardware')
  assert.equal(
    quizPageTitle('Cuestionario de DHCP: Configuración dinámica de IP', 'SRD'),
    'Test de DHCP con soluciones: Configuración dinámica de IP'
  )
  assert.equal(
    quizPageTitle('Configuración de SSH en Linux', 'Administración de sistemas operativos'),
    'Test de Configuración de SSH en Linux con soluciones'
  )
})
