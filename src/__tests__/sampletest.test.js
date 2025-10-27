import { sum } from "../sum";

test("testing the sum functionality" , () =>{
    const result = sum(3,4);
    expect(result).toBe(7);
})