::: trace Watch one changed digit get caught
```python run
import hmac

key = b"only the bank and Asha know this"
order = b"pay Ravi 500"
seal = hmac.digest(key, order, "sha256")

received = b"pay Ravi 900"
check = hmac.digest(key, received, "sha256")
print(hmac.compare_digest(seal, check))
```
@ 3-5 | Asha mixes her message with a secret key. Out comes a short **seal**. The key itself is never sent.
```sketch w=600 h=190 alt="Asha has a message, pay Ravi 500, and a key. Together they make a seal."
person(46,150,'Asha'); box(100,30,170,44,'pay Ravi 500',{c:'heap',fill:'heap',tc:'ink'}); box(100,100,170,44,'secret key',{c:'own',fill:'own',tc:'ink'}); arrow([274,54],[336,82]); arrow([274,122],[336,98]); box(340,66,100,48,'mix',{c:'soft',tc:'ink'}); arrow([444,90],[486,90]); box(490,66,96,48,'seal',{c:'ok',fill:'ok',tc:'ink'})
```
@ 7 | On the way, somebody changes one digit. They can change the message, but they do not have the key, so they cannot make a new seal.
```sketch w=600 h=190 alt="An attacker changes 500 to 900. The seal stays the same."
person(300,150,'attacker',{c:'mut'}); box(20,40,170,44,'pay Ravi 500',{c:'heap',fill:'heap',tc:'ink'}); box(20,100,100,40,'seal',{c:'ok',fill:'ok',tc:'ink'}); arrow([200,62],[268,90],{c:'mut'}); arrow([334,90],[404,62],{c:'mut'}); box(410,40,170,44,'pay Ravi 900',{c:'mut',fill:'mut',tc:'ink'}); box(410,100,100,40,'seal',{c:'ok',fill:'ok',tc:'ink'})
```
@ 8-9 | The bank mixes what it received with the same key and compares. The seals differ, so the bank refuses. This is **integrity**.
```sketch w=600 h=190 alt="The bank makes its own seal from the received message. The two seals do not match."
person(46,150,'bank'); box(100,30,170,44,'pay Ravi 900',{c:'mut',fill:'mut',tc:'ink'}); box(100,100,170,44,'same key',{c:'own',fill:'own',tc:'ink'}); arrow([274,54],[330,74]); arrow([274,122],[330,92]); box(334,60,104,46,'its seal',{c:'mut',fill:'mut',tc:'ink'}); box(490,60,96,46,'seal',{c:'ok',fill:'ok',tc:'ink'}); cross(464,84,10); text(338,142,'not the same: refused',{size:19,c:'mut'})
```
:::
