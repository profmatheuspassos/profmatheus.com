---
title: "Como hackear 1 milhão de senhas em 40 min"
pubDate: "2019-10-28"
wordpressId: 180689
slug: "como-hackear-1-milhao-de-senhas-em-40-min"
categories:
  - "tecnologia"
tags:
  - "ciberseguranca"
  - "cracker"
  - "hacker"
  - "programacao"
  - "python"
  - "seguranca"
  - "senhas"
  - "tecnologia"
---

Exatamente, você não leu errado. Vou mostrar para você como hackear 1 milhão de senhas em 40 min. E por óbvio não estou realizando nada ilegal.

A segurança na internet ainda é algo para o quê, infelizmente, nem todos dão a devida atenção. E, curiosa e surpreendentemente, as pessoas nem sempre dão atenção à primeira barreira no que diz respeito à proteção de suas informações pessoais de maneira online. Estou me referindo às senhas de acesso aos mais diferentes serviços que utilizamos.

Para além de senhas como _123456_ ou _password_, que ainda são extremamente comuns, há também o _comodismo_ das pessoas. Significa dizer, por outras palavras, que as pessoas criam senhas que lhes são convenientes, mas de fácil adivinhação. Isto, claro, quando não as reutilizam em vários sites diferentes – o que faz com que alguém mal intencionado, ao descobrir a senha de um serviço, descubra facilmente a senha de outro(s).

É por isso que replico aqui o experimento realizado por [_Fendy_](https://hackernoon.com/i-cracked-40000-passwords-with-python-yours-might-have-been-one-of-them-3fr32je), em que ele mostra como é possível hackear 1 milhão de senhas em pouquíssimo tempo utilizando a linguagem de programação Python.

## _Qual a lógica disso?_

Em resumo, o experimento foi feito utilizando-se o método de ataque de dicionário. Grosso modo estes são os passos de tal ataque:

1.  O cracker tem acesso à lista de senhas às quais já se aplicou a função hash – ou seja, ele tem acesso a algo como _e10adc3949ba59abbe56e057f20f883e_ ou _0acf4539a14b3aa27deeb4cbdf6e989f_;
2.  Ele aplica a função hash a todas as palavras existentes no dicionário (_literalmente_ um dicionário);
3.  Em seguida, compara-se os hashes resultantes das palavras do dicionário com os hashes que ele obteve.

Por exemplo, suponha que minha senha seja _Senha_ (nunca faça isso!). O hash desta palavra é igual a _ff64a1c43498d955147518733ac88c7c_ (usando o algoritmo MD5) ou a _d482c10b3d4d2a198042e6c042e7a6d292dd4d4abd4bf7820813fcc316135063_ (com o algoritmo SHA256). O cracker tem acesso a um arquivo em que um destes hashes está presente. Por óbvio que a simples leitura do número _ff64a1c43498d955147518733ac88c7c_ não significa nada. O cracker, em um ataque de dicionário, irá executar uma função para fazer o hash de todas as palavras que estão em um dicionário – e por óbvio que a palavra _Senha_ estará lá. Ao fazer o hash da palavra _Senha_ no dicionário e obter o número _ff64a1c43498d955147518733ac88c7c_, o cracker poderá comparar este número com o que obteve anteriormente – e, por óbvio, descobrirá que minha senha é a palavra _Senha_. Se estiver um pouco confuso, veja o exemplo abaixo (em inglês, mas plenamente compreensível):

<figure><img src="/midia/profmatheus/2019/10/mjbcJBhonsRS4sjyhckjjry7qr62-zsj432i2.gif" alt="Animação demonstrando um ataque de dicionário comparando hashes de senhas"><figcaption><a href="https://hackernoon.com/photos/mjbcJBhonsRS4sjyhckjjry7qr62-zsj432i2">Fonte</a></figcaption></figure>

## _Como fazer?_

Para demonstrarmos a relativa facilidade para se descobrir senhas, foi utilizado um conjunto de dados que vazou em 2009 e que está publicamente disponível na internet (_ou seja, nunca use uma senha que esteja neste conjunto_). Os passos são simples:

1.  Faça o download do material completo clicando [aqui](https://github.com/fendy3d/crack-passwords-py).
2.  Tendo o Python 3 instalado em sua máquina, rode o programa _createHash.py_. Este programa irá criar o hash de todas as senhas que estão no arquivo _1MillionPassword.txt_.
3.  Uma vez criado o hash destas senhas (coisa de 5 segundos, no máximo), execute o programa _crackPassword.py_. O programa irá identificar o número de CPUs do seu computador e irá distribuir a tarefa por cada uma delas.

No meu caso (um iMac com processador Intel Core i5 Quad-Core de 3,2 GHz, GPU AMD Radeon R9 M390 de 2GB e com 24GB de memória RAM) o processo todo demorou **40 minutos**. Você pode ver o resultado final no vídeo abaixo. Vale assistir os primeiros 25 segundos e depois pode avançar para os 8 segundos finais para ver o início e o fim do processo. Gravei tudo, mas o “miolo” do vídeo foi comprimido com velocidade 20 vezes maior na edição.

<figure>https://youtu.be/ANP7HP-3wL8</figure>

## _Moral da história:_

1.  É muito fácil descobrir senhas.
2.  Nunca reutilize suas senhas em mais de um lugar.
3.  Crie senhas com no mínimo 10 caracteres (quanto mais melhor), alternando letras maiúsculas, minúsculas, números e símbolos.
4.  Utilize um programa que salva as senhas dos sites que você acessa – e mesmo cria senhas novas, como o 1Password, o Bitwarden, o Dashlane, o RememBear, o LastPass ou o Kaspersky Password Manager, dentre vários outros (_não ganho nada deles para citá-los_). Ou, ainda o próprio Firefox Lockwise.
5.  Não tenha o hábito – que alguns infelizmente têm – de escolher como senha uma palavra qualquer de um dicionário.
6.  Use o nível máximo de segurança no seu email principal, aquele que está vinculado à maior parte de suas contas (redes sociais, bancos, escola/faculdade, etc.). Use a senha unicamente neste email. Ative a autenticação de dois fatores.
7.  Caso não tenha seguido a dica 4 acima, crie senhas com base em frases. Em vez de utilizar algo como _V1D4L0K4_ como senha, pense em uma frase e siga uma destas opções: a) Use a frase como um todo como senha (algo como _meu-1o-cachorro-se-chamava-Sardinha!_); ou b) Pense em uma frase que só faça sentido para você e crie uma senha com as iniciais da frase (_Minha namorada estudou na Universidade XPTO entre 2010 e 2015!_ vira a senha _MnenUXe10-15!_).

Para terminar: faça o teste acima e descubra por você mesmo como hackear 1 milhão de senhas em 40 min. É muito mais rápido e fácil do que parece.

Um abraço e até a próxima,

**_Prof. Matheus Passos_**
