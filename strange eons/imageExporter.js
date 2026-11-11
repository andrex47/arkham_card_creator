const caminhoPack = "C:/Users/andre/PhpstormProjects/arkham_card_creator/campanhas/50_Retornos/Retorno_ao_Legado_de_Dunwich/Exportados";

function exportarNaMarreta() {
    importPackage(java.io);
    importPackage(ca.cgjennings.apps.arkham);
    importPackage(ca.cgjennings.apps.arkham.project);

    var pastaOrigem = new File(caminhoPack); 
    var pastaDestino = new File(pastaOrigem, "PNG_Final");
    if (!pastaDestino.exists()) pastaDestino.mkdir();

    var arquivos = pastaOrigem.listFiles();
    var total = 0;

    println("🦾 Iniciando Exportação Forçada (Modo Editor)...");

    for (var i = 0; i < arquivos.length; i++) {
        var arq = arquivos[i];
        if (arq.isFile() && arq.getName().toLowerCase().endsWith(".eon")) {
            try {
                // 1. Abre o arquivo no Strange Eons como se você tivesse clicado nele
                var editor = StrangeEons.getWindow().openFile(arq);
                if (editor == null) continue;

                // 2. Espera um milésimo de segundo para o plugin "acordar"
                java.lang.Thread.sleep(100);

                var comp = editor.getGameComponent();
                var folhas = comp.createDefaultSheets();

                for (var j = 0; j < folhas.length; j++) {
                    var folha = folhas[j];
                    // 3. Agora que o editor está aberto, o createBufferedImage TEM que funcionar
                    var imagem = folha.createBufferedImage(300.0, false);

                    var lado = (j === 0) ? "_Frente" : "_Verso";
                    var nomeBase = arq.getName().replace(".eon", "");
                    var arquivoPNG = new File(pastaDestino, nomeBase + lado + ".png");

                    Packages.ca.cgjennings.graphics.ImageUtils.write(imagem, arquivoPNG, 1, 1.0);
                }

                // 4. Fecha o editor para não travar o PC com 108 abas
                editor.close();
                
                total++;
                println("✅ [" + total + "/108] " + arq.getName() + " exportada com sucesso.");
            } catch (e) {
                println("❌ Falha na carta " + arq.getName() + ": " + e);
            }
        }
    }
    alert("O massacre de Dunwich terminou! " + total + " cartas salvas.");
}

exportarNaMarreta();