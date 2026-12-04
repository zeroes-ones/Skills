## Property Catalogue

| Category | Law | Example |
|---|---|---|
| Round-trip | f⁻¹(f(x)) = x | encode∘decode, serialize∘parse |
| Idempotence | f(f(x)) = f(x) | normalize, sort, dedupe |
| Symmetry | f(a,b) = f(b,a) | set union, min/max |
| Transitivity | a<b ∧ b<c ⇒ a<c | comparators |
| Preservation | structure holds under transform | sort preserves multiset |
| Oracle | equals reference | port vs original, fast vs correct |
| Metamorphic | related inputs → related outputs | query(A∪B) ⊆ query(A)∪query(B) |
