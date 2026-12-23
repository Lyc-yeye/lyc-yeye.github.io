import pinosolve as ps

q = ps.example("heat")
q["parameters"]["k"] = 0.12
print(ps.diagnose(q))

m = ps.solve(q, report=True, animation=True)
print(m.converged, m.directory)
print(m.predict([[0.5, 0.2]]))
m2 = ps.load(m.directory)
print(m2.predict([[0.5, 0.2]]))

# A second problem with the initial function omitted
q.pop("ic")
family = ps.solve(q, report=True, animation=True)
print(family.family, family.report_path)
