import {describe, expect, it} from 'vitest';
import data from './data.json';

describe('local theory technique snapshot',()=>{
 it('contains the reference dimensions',()=>{
  expect(data.moa).toHaveLength(26); expect(data.bct).toHaveLength(74); expect(data.cell).toHaveLength(1924);
 });
 it('uses every reference tile status class',()=>{
   const classes=new Set(data.cell.map(cell=>cell.cellStatus.class));
   expect(classes).toEqual(new Set(['linked','non-link','absence','inconclusive','inconclusive error']));
  });
  it('has cells with resolvable endpoints',()=>{
  expect(data.cell.every(cell => Boolean(cell.id))).toBe(true);
 });
});
