const caminhoPack = "C:/Users/andre/PhpstormProjects/arkham_card_creator/campanhas/50_Retornos/Retorno_ao_Legado_de_Dunwich/Exportados";

function diagnostico() {
    importPackage(java.io);
    importPackage(ca.cgjennings.apps.arkham);
    
    var arquivo = new File(caminhoPack).listFiles()[0]; // Pega o primeiro .eon que achar
    if (!arquivo) return println("Nenhum arquivo .eon encontrado no caminho!");

    var comp = Packages.resources.ResourceKit.getGameComponentFromFile(arquivo);
    println("--- 🔍 DIAGNÓSTICO: " + arquivo.getName() + " ---");
    println("Classe do Componente: " + comp.getClass().getSimpleName());
    
    var folhas = comp.createDefaultSheets();
    if (folhas == null) {
        println("❌ Erro: createDefaultSheets() retornou NULL");
    } else {
        println("✅ Folhas encontradas: " + folhas.length);
        var folha = folhas[0];
        println("Classe da Folha: " + folha.getClass().getName());
        
        // Lista todos os métodos disponíveis na folha para vermos o nome real
        var metodos = folha.getClass().getMethods();
        println("--- Métodos Disponíveis (Primeiros 10): ---");
        for (var i = 0; i < Math.min(metodos.length, 10); i++) {
            println("-> " + metodos[i].getName());
        }
    }
}
diagnostico();